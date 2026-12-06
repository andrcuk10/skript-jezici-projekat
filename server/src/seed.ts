import bcrypt from "bcryptjs"
import { AppDataSource } from "./data-source.js"
import { User } from "./entities/User.js"
import { Product } from "./entities/Product.js"

// Demo accounts - documented in the README so anyone can log in and try buying
const DEMO_PASSWORD = "password123"
const DEMO_USERS = ["ana", "marko"]

type SeedProduct = {
    title: string
    description: string
    price: number
    quantity: number
    imageId: number // Picsum Photos image id
    seller: string
}

const DEMO_PRODUCTS: SeedProduct[] = [
    { title: "Capriolo city bicikl", description: "Gradski bicikl, 7 brzina, malo korišćen. Idealan za vožnju po Adi.", price: 18500, quantity: 1, imageId: 146, seller: "ana" },
    { title: "Mehanička tastatura", description: "TKL tastatura sa smeđim prekidačima i RGB pozadinskim osvetljenjem.", price: 7900, quantity: 4, imageId: 0, seller: "marko" },
    { title: "Fotoaparat Canon EOS 1200D", description: "DSLR sa objektivom 18-55mm, punjačem i torbicom.", price: 24000, quantity: 2, imageId: 250, seller: "marko" },
    { title: "Domaći med od bagrema", description: "Tegla od 900 g, direktno od pčelara iz Fruške gore.", price: 1100, quantity: 25, imageId: 312, seller: "ana" },
    { title: "Kožni ranac", description: "Ručno rađen ranac od prave kože, staje laptop do 15 inča.", price: 9500, quantity: 3, imageId: 21, seller: "ana" },
    { title: "Bežične slušalice", description: "Over-ear slušalice sa poništavanjem buke i baterijom od 30 sati.", price: 12500, quantity: 6, imageId: 145, seller: "marko" },
    { title: "Sobna biljka Monstera", description: "Monstera deliciosa u saksiji, visina oko 60 cm.", price: 3200, quantity: 8, imageId: 152, seller: "ana" },
    { title: "Džezva i šoljice za kafu", description: "Bakarna džezva i set od šest porcelanskih šoljica.", price: 2700, quantity: 5, imageId: 766, seller: "ana" },
    { title: "Laptop stalak od aluminijuma", description: "Podesiv po visini, sklopiv, poboljšava držanje dok radiš.", price: 2400, quantity: 12, imageId: 180, seller: "marko" },
    { title: "Patike za trčanje", description: "Broj 43, prešle oko 50 km, odlično očuvane.", price: 6500, quantity: 1, imageId: 103, seller: "marko" },
    { title: "Knjiga: Na Drini ćuprija", description: "Ivo Andrić, tvrdi povez, izdanje Lagune.", price: 1300, quantity: 10, imageId: 24, seller: "ana" },
    { title: "Retro gramofon", description: "Gramofon sa ugrađenim zvučnicima i Bluetooth-om, radi i sa pločama od 78 obrtaja.", price: 15900, quantity: 2, imageId: 399, seller: "marko" },
    { title: "Set keramičkih tanjira", description: "Šest dubokih i šest plitkih tanjira, ručno oslikani.", price: 4800, quantity: 4, imageId: 225, seller: "ana" },
    { title: "Šator za dve osobe", description: "Lagan šator za planinarenje, vodootporan, 2,1 kg.", price: 8900, quantity: 3, imageId: 1018, seller: "marko" },
]

/**
 * Fills an empty database with demo users and products, so the app
 * doesn't start empty (and pagination is visible right away).
 * Runs only when there are no products yet; disable with SEED_DEMO_DATA=false.
 */
export async function seedDatabase() {
    if (process.env.SEED_DEMO_DATA === "false") return

    const productRepository = AppDataSource.getRepository(Product)
    if (await productRepository.count() > 0) return

    const userRepository = AppDataSource.getRepository(User)
    const hashedPassword = await bcrypt.hash(DEMO_PASSWORD, 10)

    const users = new Map<string, User>()
    for (const username of DEMO_USERS) {
        const existing = await userRepository.findOneBy({ username })
        const user = existing ?? await userRepository.save(userRepository.create({ username, password: hashedPassword }))
        users.set(username, user)
    }

    // Saved one by one so each product gets its own created_at (stable ordering)
    for (const p of DEMO_PRODUCTS) {
        await productRepository.save(productRepository.create({
            title: p.title,
            description: p.description,
            price: p.price,
            quantity: p.quantity,
            image_url: `https://picsum.photos/id/${p.imageId}/600/400`,
            creator: users.get(p.seller),
        }))
    }

    console.log(`Seeded ${DEMO_USERS.length} demo users and ${DEMO_PRODUCTS.length} demo products`)
}
