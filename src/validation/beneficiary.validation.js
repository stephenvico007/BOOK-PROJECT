import { z } from "zod";

export const createBeneficiarySchema = z.object({
    body: z.object({
        name: z.string()
            .trim()
            .min(2, "Beneficiary name must be at least 2 characters"),

        type: z.enum(
            ["school", "library", "organization", "community"],
            {
                message: "Invalid beneficiary type"
            }
        ),

        contactPerson: z.string()
            .trim()
            .optional(),

        phone: z.string()
            .trim()
            .min(7, "Please provide a valid phone number")
            .optional()
            .or(z.literal("")),

        email: z.string()
            .trim()
            .email("Please provide a valid email address")
            .optional()
            .or(z.literal("")),

        address: z.string()
            .trim()
            .optional(),

        location: z.string()
            .trim()
            .optional(),

        notes: z.string()
            .trim()
            .optional()
    }),

    params: z.object({}),
    query: z.object({})
});