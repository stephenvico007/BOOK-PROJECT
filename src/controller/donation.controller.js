import mongoose from "mongoose";
import Donation from "../model/donation.model.js";
import Donor from "../model/donor.model.js";
import Book from "../model/book.model.js";
import generateReference from "../utils/generateReference.js";

export const createDonation = async (req, res) => {
    try {
        const {
            donor,
            items,
            donationDate,
            notes
        } = req.body;

        if (!donor || !items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Donor and at least one book item are required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(donor)) {
            return res.status(400).json({
                message: "Invalid donor ID"
            });
        }

        const donorRecord = await Donor.findById(donor);

        if (!donorRecord) {
            return res.status(404).json({
                message: "Donor not found"
            });
        }

        if (!donorRecord.isActive) {
            return res.status(400).json({
                message: "Cannot create donation for an inactive donor"
            });
        }

        let totalBooks = 0;
        const donationItems = [];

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

            donationItems.push({
                book: book._id,
                quantity: item.quantity,
                condition: item.condition || "good"
            });

            totalBooks += item.quantity;
        }

        const referenceNumber = generateReference("DON");

        const donation = await Donation.create({
            donor: donorRecord._id,
            items: donationItems,
            donationDate,
            referenceNumber,
            totalBooks,
            notes,
            receivedBy: req.user._id
        });

        for (const item of donationItems) {
            await Book.findByIdAndUpdate(
                item.book,
                {
                    $inc: {
                        quantity: item.quantity,
                        availableQuantity: item.quantity
                    }
                }
            );
        }

        const populatedDonation = await Donation.findById(donation._id)
            .populate("donor", "name type email phone")
            .populate("items.book", "title slug author category")
            .populate("receivedBy", "name email role");

        res.status(201).json({
            message: "Donation recorded successfully",
            donation: populatedDonation
        });

    } catch (error) {
        console.error("Create donation error:", error);

        res.status(500).json({
            message: "Server error while creating donation"
        });
    }
};

export const getDonations = async (req, res) => {
    try {
        const donations = await Donation.find()
            .populate("donor", "name type email phone")
            .populate("items.book", "title slug author category")
            .populate("receivedBy", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Donations retrieved successfully",
            count: donations.length,
            donations
        });

    } catch (error) {
        console.error("Get donations error:", error);

        res.status(500).json({
            message: "Server error while retrieving donations"
        });
    }
};

export const getDonationById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid donation ID"
            });
        }

        const donation = await Donation.findById(id)
            .populate("donor", "name type email phone")
            .populate("items.book", "title slug author category")
            .populate("receivedBy", "name email role");

        if (!donation) {
            return res.status(404).json({
                message: "Donation not found"
            });
        }

        res.status(200).json({
            message: "Donation retrieved successfully",
            donation
        });

    } catch (error) {
        console.error("Get donation error:", error);

        res.status(500).json({
            message: "Server error while retrieving donation"
        });
    }
};