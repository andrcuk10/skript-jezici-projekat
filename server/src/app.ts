import express, { Application } from "express"
import userRoutes from './routes/userRoutes.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import "reflect-metadata" // Potrebno za TypeORM
import { AppDataSource } from "./data-source.js"
import { APIErrorCommon } from "./types/Error.js"
import paginate from 'express-paginate'
import cors from 'cors'
import path from "node:path"
import * as http from 'http'
import history from 'connect-history-api-fallback'
import { initSocket } from "./socket.js"
import { seedDatabase } from "./seed.js"

const __dirname = path.resolve()

const app: Application = express()
const server = http.createServer(app)
export const io = initSocket(server)
const port = parseInt(process.env.PORT ?? '3000', 10)
// Built Vue client (copied here by the Dockerfile)
const clientDist = process.env.CLIENT_DIST ?? path.join(__dirname, 'public')

app.use(express.json())
app.use(cors({
    origin: '*',
    optionsSuccessStatus: 200
}))

try {
    await AppDataSource.initialize()
    console.log("Data Source has been initialized!")
    await seedDatabase()

    app.use('/api/auth', userRoutes)
    app.use('/api/products', productRoutes)
    app.use('/api/orders', orderRoutes)

    // express-paginate
    app.use(paginate.middleware(10, 25))

    app.use(history({
        rewrites: [
            { from: /^\/api\/.*$/, to: context => context.parsedUrl.pathname }
        ]
    }))
    app.use(express.static(clientDist))

    app.use((req, res, next) => {
        res.status(200).sendFile(path.join(clientDist, 'index.html'));
    })

    // globalni error handler
    app.use((err, req, res, next) => {
        console.log('Server Error: ', err)
        const error: APIErrorCommon = {
            failed: true,
            code: "INTERNAL_ERROR"
        }
        res.status(500).json(error)
    })

    server.listen(port, '0.0.0.0', () => {
        console.log(`Server listening on http://localhost:${port}`)
    })
} catch (error) {
    console.error("Error during Data Source initialization", error)
}
