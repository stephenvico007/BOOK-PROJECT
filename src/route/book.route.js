import express from "express";

import {
    createBook,
    getBooks,
    getBookById,
    getBookBySlug,
    updateBook,
    deleteBook,
    restoreBook
} from "../controller/book.controller.js";
import validate from "../middleware/validate.middleware.js";
import { createBookSchema } from "../validation/book.validation.js";
import protect from "../middleware/protect.middleware.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    isRole(["admin", "staff"]),
    validate(createBookSchema),
    createBook
);

router.get(
    "/",
    protect,
    isRole(["admin", "staff"]),
    getBooks
);

router.get(
    "/slug/:slug",
    protect,
    isRole(["admin", "staff"]),
    getBookBySlug
);

router.get(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    getBookById
);

router.patch(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    updateBook
);

router.delete(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    deleteBook
);

router.patch(
    "/:id/restore",
    protect,
    isRole(["admin"]),
    restoreBook
);

export default router;