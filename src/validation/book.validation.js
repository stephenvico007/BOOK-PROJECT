import { z } from "zod";

export const createBookSchema = z.object({
    body: z.object({
        title: z
            .string()
            .trim()
            .min(2, "Book title must be at least 2 characters"),

        author: z
            .string()
            .trim()
            .min(2, "Author name must be at least 2 characters"),

        isbn: z
            .string()
            .trim()
            .optional()
            .or(z.literal("")),

        category: z
            .string()
            .trim()
            .min(2, "Category is required"),

        description: z
            .string()
            .trim()
            .optional(),

        condition: z
            .enum(["new", "good", "fair", "poor"], {
                message: "Invalid book condition"
            })
            .optional(),

        quantity: z
            .number()
            .int("Quantity must be a whole number")
            .min(0, "Quantity cannot be negative")
    }),

    params: z.object({}),
    query: z.object({})
});