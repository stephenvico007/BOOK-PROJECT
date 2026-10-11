import { z } from "zod";

export const createDistributionSchema = z.object({
    body: z.object({
        beneficiary: z.string().min(1, "Beneficiary is required"),

        items: z.array(
            z.object({
                book: z.string().min(1, "Book is required"),
                quantity: z
                    .number()
                    .int("Quantity must be a whole number")
                    .min(1, "Quantity must be at least 1")
            })
        ).min(1, "At least one distribution item is required"),

        distributionDate: z
            .string()
            .datetime("Invalid distribution date")
            .optional(),

        destination: z.string().trim().optional(),

        notes: z.string().trim().optional()
    }),

    params: z.object({}),
    query: z.object({})
});