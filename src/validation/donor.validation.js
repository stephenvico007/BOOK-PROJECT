import { z } from "zod";

export const createDonorSchema = z.object({
    body: z.object({
        name: z
            .string()
            .trim()
            .min(2, "Donor name must be at least 2 characters"),

        type: z
            .enum(["individual", "organization"], {
                message: "Donor type must be individual or organization"
            }),

        email: z
            .string()
            .trim()
            .email("Please provide a valid email address")
            .optional()
            .or(z.literal("")),

        phone: z
            .string()
            .trim()
            .min(7, "Please provide a valid phone number")
            .optional()
            .or(z.literal("")),

        address: z
            .string()
            .trim()
            .optional(),

        organization: z
            .string()
            .trim()
            .optional(),

        notes: z
            .string()
            .trim()
            .optional()
    }),

    params: z.object({}),
    query: z.object({})
});