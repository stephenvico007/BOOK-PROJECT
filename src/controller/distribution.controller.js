import mongoose from "mongoose";
import generateReference from "../utils/generateReference.js";
import Distribution from "../model/distribution.model.js";
import Beneficiary from "../model/beneficiary.model.js";
import Book from "../model/book.model.js";

export const createDistribution = async (req, res) => {
    try {
        const {
            beneficiary,
            items,
            distributionDate,
            destination,
            notes
        } = req.body;

        // Validate beneficiary and items
        if (!beneficiary || !items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Beneficiary and at least one book item are required"
            });
        }

        // Validate beneficiary ID
        if (!mongoose.Types.ObjectId.isValid(beneficiary)) {
            return res.status(400).json({
                message: "Invalid beneficiary ID"
            });
        }

        // Find beneficiary
        const beneficiaryRecord = await Beneficiary.findById(beneficiary);

        if (!beneficiaryRecord) {
            return res.status(404).json({
                message: "Beneficiary not found"
            });
        }

        // Check beneficiary status
        if (!beneficiaryRecord.isActive) {
            return res.status(400).json({
                message: "Cannot create distribution for an inactive beneficiary"
            });
        }

        let totalBooks = 0;
        const distributionItems = [];

        // Validate each book
        for (const item of items) {

            if (!item.book || !mongoose.Types.ObjectId.isValid(item.book)) {
                return res.status(400).json({
                    message: "Invalid book ID"
                });
            }

            if (!item.quantity || item.quantity < 1) {
                return res.status(400).json({
                    message: "Book quantity must be at least 1"
                });
            }

            const book = await Book.findById(item.book);

            if (!book) {
                return res.status(404).json({
                    message: "Book not found"
                });
            }

            if (!book.isActive) {
                return res.status(400).json({
                    message: `Book "${book.title}" is inactive`
                });
            }

            // Check available inventory
            if (item.quantity > book.availableQuantity) {
                return res.status(400).json({
                    message: `Not enough available quantity for "${book.title}". Available: ${book.availableQuantity}`
                });
            }

            distributionItems.push({
                book: book._id,
                quantity: item.quantity
            });

            totalBooks += item.quantity;
        }

const referenceNumber = generateReference("DIST");

        // Create distribution
        const distribution = await Distribution.create({
            beneficiary: beneficiaryRecord._id,
            items: distributionItems,
            distributionDate,
            referenceNumber,
            totalBooks,
            destination,
            notes,
            distributedBy: req.user._id
        });

        // Reduce available inventory
        for (const item of distributionItems) {
            await Book.findByIdAndUpdate(
                item.book,
                {
                    $inc: {
                        availableQuantity: -item.quantity
                    }
                }
            );
        }

        // Populate response
        const populatedDistribution = await Distribution.findById(
            distribution._id
        )
            .populate(
                "beneficiary",
                "name slug type contactPerson phone email"
            )
            .populate(
                "items.book",
                "title slug author category"
            )
            .populate(
                "distributedBy",
                "name email role"
            );

        res.status(201).json({
            message: "Distribution recorded successfully",
            distribution: populatedDistribution
        });

    } catch (error) {
        console.error("Create distribution error:", error);

        res.status(500).json({
            message: "Server error while creating distribution"
        });
    }
};


export const getDistributions = async (req, res) => {
    try {

        const distributions = await Distribution.find()
            .populate(
                "beneficiary",
                "name slug type contactPerson phone email"
            )
            .populate(
                "items.book",
                "title slug author category"
            )
            .populate(
                "distributedBy",
                "name email role"
            )
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Distributions retrieved successfully",
            count: distributions.length,
            distributions
        });

    } catch (error) {

        console.error("Get distributions error:", error);

        res.status(500).json({
            message: "Server error while retrieving distributions"
        });
    }
};


export const getDistributionById = async (req, res) => {
    try {

        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid distribution ID"
            });
        }

        const distribution = await Distribution.findById(id)
            .populate(
                "beneficiary",
                "name slug type contactPerson phone email"
            )
            .populate(
                "items.book",
                "title slug author category"
            )
            .populate(
                "distributedBy",
                "name email role"
            );

        if (!distribution) {
            return res.status(404).json({
                message: "Distribution not found"
            });
        }

        res.status(200).json({
            message: "Distribution retrieved successfully",
            distribution
        });

    } catch (error) {

        console.error("Get distribution error:", error);

        res.status(500).json({
            message: "Server error while retrieving distribution"
        });
    }
};