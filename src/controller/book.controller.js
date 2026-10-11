import mongoose from "mongoose";
import slugify from "slugify";
import Book from "../model/book.model.js";

export const createBook = async (req, res) => {
    try {
        const {
            title,
            author,
            isbn,
            category,
            description,
            condition,
            quantity
        } = req.body;

        if (!title || !author || !category || quantity === undefined) {
            return res.status(400).json({
                message: "Title, author, category and quantity are required"
            });
        }

        if (quantity < 0) {
            return res.status(400).json({
                message: "Quantity cannot be negative"
            });
        }

        const slug = slugify(title, {
            lower: true,
            strict: true
        });

        const existingBook = await Book.findOne({ slug });

        if (existingBook) {
            return res.status(409).json({
                message: "A book with this title already exists"
            });
        }

        if (isbn) {
            const existingISBN = await Book.findOne({ isbn });

            if (existingISBN) {
                return res.status(409).json({
                    message: "A book with this ISBN already exists"
                });
            }
        }

        const book = await Book.create({
            title,
            slug,
            author,
            isbn,
            category,
            description,
            condition,
            quantity,
            availableQuantity: quantity,
            createdBy: req.user._id
        });

        res.status(201).json({
            message: "Book created successfully",
            book
        });
    } catch (error) {
        console.error("Create book error:", error);

        res.status(500).json({
            message: "Server error while creating book"
        });
    }
};

export const getBooks = async (req, res) => {
    try {
        const books = await Book.find()
            .populate("createdBy", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Books retrieved successfully",
            count: books.length,
            books
        });
    } catch (error) {
        console.error("Get books error:", error);

        res.status(500).json({
            message: "Server error while retrieving books"
        });
    }
};

export const getBookById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const book = await Book.findById(id)
            .populate("createdBy", "name email role");

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book retrieved successfully",
            book
        });
    } catch (error) {
        console.error("Get book error:", error);

        res.status(500).json({
            message: "Server error while retrieving book"
        });
    }
};

export const getBookBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const book = await Book.findOne({ slug })
            .populate("createdBy", "name email role");

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book retrieved successfully",
            book
        });
    } catch (error) {
        console.error("Get book by slug error:", error);

        res.status(500).json({
            message: "Server error while retrieving book"
        });
    }
};

export const updateBook = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            author,
            isbn,
            category,
            description,
            condition,
            quantity
        } = req.body || {};

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        if (title !== undefined && title !== book.title) {
            const newSlug = slugify(title, {
                lower: true,
                strict: true
            });

            const existingBook = await Book.findOne({
                slug: newSlug,
                _id: { $ne: id }
            });

            if (existingBook) {
                return res.status(409).json({
                    message: "A book with this title already exists"
                });
            }

            book.title = title;
            book.slug = newSlug;
        }

        if (isbn !== undefined && isbn !== book.isbn) {
            const existingISBN = await Book.findOne({
                isbn,
                _id: { $ne: id }
            });

            if (existingISBN) {
                return res.status(409).json({
                    message: "A book with this ISBN already exists"
                });
            }

            book.isbn = isbn;
        }

        if (quantity !== undefined) {
            if (quantity < 0) {
                return res.status(400).json({
                    message: "Quantity cannot be negative"
                });
            }

            const difference = quantity - book.quantity;

            if (book.availableQuantity + difference < 0) {
                return res.status(400).json({
                    message: "Quantity cannot be less than distributed quantity"
                });
            }

            book.quantity = quantity;
            book.availableQuantity += difference;
        }

        if (author !== undefined) book.author = author;
        if (category !== undefined) book.category = category;
        if (description !== undefined) book.description = description;
        if (condition !== undefined) book.condition = condition;

        await book.save();

        res.status(200).json({
            message: "Book updated successfully",
            book
        });
    } catch (error) {
        console.error("Update book error:", error);

        res.status(500).json({
            message: "Server error while updating book"
        });
    }
};

export const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        book.isActive = false;

        await book.save();

        res.status(200).json({
            message: "Book deactivated successfully"
        });
    } catch (error) {
        console.error("Delete book error:", error);

        res.status(500).json({
            message: "Server error while deactivating book"
        });
    }
};

export const restoreBook = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        book.isActive = true;

        await book.save();

        res.status(200).json({
            message: "Book restored successfully",
            book
        });
    } catch (error) {
        console.error("Restore book error:", error);

        res.status(500).json({
            message: "Server error while restoring book"
        });
    }
};