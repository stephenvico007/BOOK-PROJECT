import { z } from "zod";

export const createDonationSchema = z.object({
    body: z.object({
        donor: z
            .string()
            .min(1, "Donor is required"),

        items: z
            .array(
                z.object({
                    book: z
                        .string()
                        .min(1, "Book is required"),

                    quantity: z
                        .number()
                        .int("Quantity must be a whole number")
                        .min(1, "Quantity must be at least 1"),

                    condition: z
                        .enum(["new", "good", "fair", "poor"], {
                            message: "Invalid book condition"
                        })
                        .optional()
                })
            )
            .min(1, "At least one donation item is required"),

        donationDate: z
            .string()
            .datetime("Invalid donation date")
            .optional(),

        notes: z
            .string()
            .trim()
            .optional()
    }),

    params: z.object({}),
    query: z.object({})
});