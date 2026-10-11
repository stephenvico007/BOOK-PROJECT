import express from "express";
import Book from "../model/book.model.js";

import protect from "../middleware/protect.middleware.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

// Get current inventory
router.get(
    "/",
    protect,
    isRole(["admin", "staff"]),
    async (req, res) => {
        try {
            const books = await Book.find({ isActive: true })
                .select("title slug author category quantity availableQuantity condition")
                .sort({ title: 1 });

            const totalTitles = books.length;

            const totalBooks = books.reduce(
                (sum, book) => sum + book.quantity,
                0
            );

            const totalAvailable = books.reduce(
                (sum, book) => sum + book.availableQuantity,
                0
            );

            const totalDistributed = totalBooks - totalAvailable;

            res.status(200).json({
                message: "Inventory retrieved successfully",
                summary: {
                    totalTitles,
                    totalBooks,
                    totalAvailable,
                    totalDistributed
                },
                inventory: books
            });

        } catch (error) {
            console.error("Get inventory error:", error);

            res.status(500).json({
                message: "Server error while retrieving inventory"
            });
        }
    }
);

export default router;