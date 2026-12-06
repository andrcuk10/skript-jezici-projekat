import { Request, Response } from 'express'
import { AppDataSource } from '../data-source.js'
import { CreateOrderDto, OrderDto } from '../types/EntityDTOs.js'
import { Product } from '../entities/Product.js'
import { Order } from '../entities/Order.js'
import { APIErrorCommon, ErrorCode } from '../types/Error.js'
import { User } from '../entities/User.js'
import { NewOrderRes, OrdersListingPage } from '../types/Responses.js'
import { validate as uuidValidate } from 'uuid'
import { io } from '../app.js'

const orderRepository = AppDataSource.getRepository(Order)

export const makeOrder = async (req: Request, res: Response) => {
    const order: CreateOrderDto = req.body
    // The buyer is whoever owns the JWT (set by the authenticate middleware),
    // never a user id sent in the request body
    const buyerId = req.userId

    // The whole purchase is ONE transaction: either the stock is decreased AND the order
    // is saved, or nothing changes at all (automatic rollback if anything throws).
    const result = await AppDataSource.transaction(async (manager) => {
        // SELECT ... FOR UPDATE: lock this product's row until the transaction ends.
        // A concurrent order for the SAME product waits here and then reads the
        // already-decreased quantity, so two buyers can never get the last item.
        // Orders for OTHER products are not blocked (the lock is per row).
        const product = await manager.findOne(Product, {
            where: { id: order.product_id },
            lock: { mode: 'pessimistic_write' },
        })
        if (!product) {
            return { error: 'NO_SUCH_ENTITY' as ErrorCode }
        }

        const user = await manager.findOne(User, { where: { id: buyerId } })
        if (!user) {
            return { error: 'NO_SUCH_ENTITY' as ErrorCode }
        }

        if (order.quantity > product.quantity) {
            return { error: 'OUT_OF_STOCK' as ErrorCode }
        }

        product.quantity -= order.quantity
        const savedProduct = await manager.save(product)

        // Price comes from the database (read under the lock), never from the client
        const value = product.price * order.quantity

        const savedOrder = await manager.save(manager.create(Order, {
            value,
            quantity: order.quantity,
            creator: user,
            product: savedProduct,
        }))

        return { product: savedProduct, order: savedOrder }
    })

    if ('error' in result) {
        const error: APIErrorCommon = {
            failed: true,
            code: result.error
        }
        return res.status(400).json(error)
    }

    const { product, order: savedOrder } = result

    // Notify viewers only AFTER the transaction has committed,
    // so clients never see a quantity that could still be rolled back.
    io.to(`product:${product.id}`).emit('product-updated', {
        productId: product.id,
        quantity: product.quantity
    })

    const responseAPI: NewOrderRes = {
        failed: false,
        order: {
            order_id: savedOrder.id,
            product_title: product.title,
            product_value: product.price,
            product_quantity: product.quantity,
            created_at: savedOrder.created_at
        }
    }
    return res.status(201).json(responseAPI)
}

export const userOrders = async (req: Request, res: Response) => {
    const user_id = req.params.userId
    // provera da li je id tipa uuid
    if(!uuidValidate(user_id)) {
        const error: APIErrorCommon = {
            failed: true,
            code: "NO_SUCH_ENTITY"
        }
        return res.status(400).json(error)
    }

    const id = req.userId
    if(id !== user_id) {
        const error: APIErrorCommon = {
            failed: true,
            code: "NOT_YOURS"
        }
        return res.status(400).json(error)
    }

    // Uzmi `limit` i `offset` iz express-paginate middleware-a
    const limit = parseInt(req.query.limit as string, 10) || 10;
    const page = parseInt(req.query.page as string, 10) || 1
    // const offset = req.skip;
    const offset = (page - 1) * limit

    const [userOrders, total] = await orderRepository.findAndCount({
        skip: offset,
        take: limit,
        relations: {
            creator: true,
            product: true,
        },
        where: {
            creator: {
                id: user_id
            }
        }
    })

    const orderDTOs: OrderDto[] = []
    userOrders.forEach((order) => {
        const orderDTO: OrderDto = {
            order_id: order.id,
            value: order.value,
            quantity: order.quantity,
            user_id: order.creator.id,
            product_id: order.product.id,
            created_at: order.created_at,
            updated_at: order.updated_at
        }

        orderDTOs.push(orderDTO)
    })

    const responseAPI: OrdersListingPage = {
        orders: orderDTOs,
        total: total
    }
    return res.status(200).json(responseAPI)
}