import { z } from "zod";

export const productSchema = z.object({
    title: z.string().min(1, 'Title is required').max(40, 'Title maximum size is 40'),
    description: z.string().max(200, 'Description maximum size is 200').optional(),
    price: z.number().positive(),
    quantity: z.number().positive(),
    // Only checked to be a valid https URL - the server never requests it (no SSRF).
    // The browser loads the image and shows a placeholder if it can't.
    image_url: z.url({ protocol: /^https$/, error: 'Image must be a valid https URL' }).max(2048)
})

export const updateProductSchema = productSchema.partial()