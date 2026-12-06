import { DataSource } from "typeorm";
import { User } from "./entities/User.js";
import { Product } from "./entities/Product.js";
import { Order } from "./entities/Order.js";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT, 10),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true,
    logging: process.env.DB_LOGGING === "true",
    entities: [User, Product, Order],
    subscribers: [],
    migrations: [],
})