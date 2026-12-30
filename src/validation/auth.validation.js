
import { z } from "zod";

export const registerSchema = z.object({
    body: z.object({
        name: z
            .string()
            .trim()
            .min(3, "Name must be at least 3 characters")
            .max(50, "Name cannot exceed 50 characters"),

        email: z
            .string()
            .trim()
            .toLowerCase()
            .email("Please provide a valid email address"),

        password: z
            .string()
            .min(8, "Password must be at least 8 characters"),

        phone: z
            .string()
            .trim()
            .min(7, "Please provide a valid phone number")
    }),

    params: z.object({}),

    query: z.object({})
});

export const loginSchema = z.object({
    body: z.object({
        email: z
            .string()
            .trim()
            .toLowerCase()
            .email("Please provide a valid email address"),

        password: z
            .string()
            .min(8, "Password must be at least 8 characters")
    }),

    params: z.object({}),

    query: z.object({})
});
