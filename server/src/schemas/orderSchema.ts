import { z } from "zod";

// The client only says WHAT it wants to buy and HOW MANY.
// The buyer (from the JWT) and the price (from the database) are decided by the server.
export const orderSchema = z.object({
    product_id: z.uuid('Invalid product id'),
    quantity: z.number().int('Quantity must be a whole number').positive('Quantity must be positive')
})