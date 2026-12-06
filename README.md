# Temu sa Temua — Real-time Marketplace

A full-stack marketplace where users list products for sale and buy from each other — with **live inventory**:
when someone places an order, every user viewing that product sees the stock count update instantly, without refreshing.

Built with **TypeScript end to end**: an Express REST API + Socket.IO on the backend, a Vue 3 SPA on the frontend, and PostgreSQL for storage.
Runs locally with a single `docker compose up`.

> Final project for the *Scripting Languages* course at the School of Computing (RAF), Belgrade.

---

## Features

- **Accounts** — register / log in with JWT authentication; passwords hashed with bcrypt
- **Products** — create, edit and delete your own listings; browse all products or filter by seller, with pagination
- **Ownership checks** — only the creator of a product can modify or delete it
- **Orders** — buy products with a stock check (`OUT_OF_STOCK` when there isn't enough); see your order history
- **Safe under concurrency** — each order runs in a database transaction that locks the product row (`SELECT … FOR UPDATE`), so simultaneous buyers can never oversell stock
- **Real-time stock updates** — each product page joins its own Socket.IO room; a new order pushes the new quantity to everyone in that room
- **Validated input** — every request body is validated with Zod schemas on the server (and with vee-validate + Zod in forms on the client)
- **Consistent API errors** — typed error codes (`NOT_AUTHENTICATED`, `NOT_YOURS`, `NO_SUCH_ENTITY`, `INVALID_DATA`, …) that the client maps to user-facing messages
- **Product images by URL** — validated as an `https` URL and loaded by the browser, with a placeholder if the image can't be loaded

## Architecture

```mermaid
flowchart LR
    subgraph Browser
        SPA["Vue 3 SPA<br/>Pinia · Vue Router"]
    end

    subgraph Server["Node.js server (Express 5)"]
        API["REST API<br/>/api/auth · /api/products · /api/orders"]
        WS["Socket.IO<br/>room per product"]
        STATIC["Static files<br/>(built SPA)"]
    end

    DB[("PostgreSQL")]

    SPA -- "HTTP + JWT" --> API
    SPA <-- "WebSocket" --> WS
    SPA -. "initial load" .-> STATIC
    API -- "TypeORM" --> DB
    API -- "order placed → emit product-updated" --> WS
```

A single Node process serves the REST API, the WebSocket connections **and** the built Vue app, so in production
everything is on one origin (no CORS setup needed between client and server).

**Request flow on the server:** `route → authenticate (JWT) → validate (Zod) → controller → TypeORM repository`

**Live update flow:**
1. User A opens a product page → the client emits `join-product` → the server puts the socket in room `product:<id>`
2. User B places an order → the server checks stock, decrements it and saves the order
3. The server emits `product-updated` with the new quantity to room `product:<id>` → User A's page updates instantly

## Tech stack

| Layer    | Technologies |
|----------|--------------|
| Frontend | Vue 3 (Composition API), TypeScript, Pinia, Vue Router, vee-validate + Zod, socket.io-client, Vite |
| Backend  | Node.js, Express 5, TypeScript, Socket.IO, TypeORM, Zod, JSON Web Tokens, bcrypt |
| Database | PostgreSQL |
| Tooling  | Docker (multi-stage build), Docker Compose, ESLint, Prettier |

## Getting started

### Option 1 — Docker (recommended)

Requires [Docker](https://docs.docker.com/get-docker/).

```bash
git clone https://github.com/andrcuk10/skript-jezici-projekat.git
cd skript-jezici-projekat
cp .env.example .env          # then set JWT_SECRET (and DB_PASSWORD) in .env
docker compose up --build
```

Open **http://localhost:3000**.

On first start the database is seeded with **14 demo products** and two demo accounts, so the shop isn't empty
(set `SEED_DEMO_DATA=false` in `.env` to start with an empty database):

| Username | Password      |
|----------|---------------|
| `ana`    | `password123` |
| `marko`  | `password123` |

To see the real-time updates: open the same product in two browser windows, log in as `ana` in one and `marko` in the other,
buy a product that belongs to the other user and watch the stock change in both windows.

### Option 2 — Run locally for development

Requires Node.js 22+ and PostgreSQL (or just start the database from Compose: `docker compose up db`).

```bash
cp .env.example .env              # DB_HOST=localhost for local runs

# Terminal 1 — API + WebSocket server on :3000
cd server
npm install
npm run dev

# Terminal 2 — Vite dev server with hot reload on :5173
cd client
npm install
npm run dev
```

Open **http://localhost:5173**. Vite proxies `/api` and `/socket.io` to the Express server, so the client code is the same in development and production.

## API overview

All bodies are JSON. 🔒 = requires `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/auth/register` | Create an account |
| POST   | `/api/auth/login` | Log in, returns a JWT |
| GET    | `/api/products?page=&limit=&creator=&older_first=` | List products (paginated, optional seller filter) |
| GET    | `/api/products/:productId` | Get one product |
| POST   | `/api/products` 🔒 | Create a product |
| PATCH  | `/api/products/:productId` 🔒 | Update your product |
| DELETE | `/api/products/:productId` 🔒 | Delete your product |
| POST   | `/api/orders` 🔒 | Place an order (checks and decrements stock) |
| GET    | `/api/orders/:userId?page=&limit=` 🔒 | Your order history |

**WebSocket events:** client → server `join-product(productId)`; server → client `product-updated { productId, quantity }`.

Errors always have the shape `{ "failed": true, "code": "<ERROR_CODE>" }`.

## Project structure

```
.
├── client/                 # Vue 3 SPA
│   └── src/
│       ├── views/          # pages (products, product detail, login, profile…)
│       ├── components/     # reusable UI (product card, forms, pagination…)
│       ├── stores/         # Pinia stores: auth, products, orders, socket
│       ├── repository/     # all HTTP calls to the API in one layer
│       └── types/          # shared request / response types
├── server/                 # Express API + Socket.IO
│   └── src/
│       ├── routes/         # URL → middleware chain → controller
│       ├── controllers/    # request handling and business logic
│       ├── middlewares/    # authentication, Zod validation, image check
│       ├── entities/       # TypeORM entities: User, Product, Order
│       ├── schemas/        # Zod request schemas
│       ├── seed.ts         # demo users + products for an empty database
│       └── socket.ts       # Socket.IO setup and product rooms
├── Dockerfile              # multi-stage: build client → build server → slim runtime
├── docker-compose.yml      # app + PostgreSQL (with healthcheck)
└── .env.example
```

## Known limitations & next steps

This started as a course project; these are the improvements I'm planning next:

- [x] Place orders inside a database transaction with row locking, so two simultaneous orders can't oversell the last item
- [x] Take the buyer and the price from the server side (JWT + product price) instead of the request body
- [x] Use only the Zod-parsed request body (protection against mass assignment)
- [x] Stop fetching image URLs on the server (removed an SSRF risk); the browser loads them with a placeholder fallback
- [ ] Image upload (file storage) instead of external image URLs
- [ ] Token expiry, consistent HTTP status codes (404 / 409), TypeORM migrations instead of `synchronize`
- [ ] Automated tests and a GitHub Actions CI pipeline
