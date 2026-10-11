import User from "../model/user.model.js";
import Donor from "../model/donor.model.js";
import Book from "../model/book.model.js";
import Donation from "../model/donation.model.js";
import Beneficiary from "../model/beneficiary.model.js";
import Distribution from "../model/distribution.model.js";

export const getDashboardReport = async (req, res) => {
    try {
        const [
            totalUsers,
            totalDonors,
            totalBooks,
            totalDonations,
            totalBeneficiaries,
            totalDistributions
        ] = await Promise.all([
            User.countDocuments({ isActive: true }),
            Donor.countDocuments({ isActive: true }),
            Book.countDocuments({ isActive: true }),
            Donation.countDocuments(),
            Beneficiary.countDocuments({ isActive: true }),
            Distribution.countDocuments()
        ]);

        const books = await Book.find({ isActive: true })
            .select("quantity availableQuantity");

        const totalBookQuantity = books.reduce(
            (sum, book) => sum + book.quantity,
            0
        );

        const totalAvailableBooks = books.reduce(
            (sum, book) => sum + book.availableQuantity,
            0
        );

        const totalDistributedBooks =
            totalBookQuantity - totalAvailableBooks;

        res.status(200).json({
            message: "Dashboard report retrieved successfully",

            summary: {
                totalUsers,
                totalDonors,
                totalBookTitles: totalBooks,
                totalBookQuantity,
                totalAvailableBooks,
                totalDistributedBooks,
                totalDonations,
                totalBeneficiaries,
                totalDistributions
            }
        });

    } catch (error) {
        console.error("Dashboard report error:", error);

        res.status(500).json({
            message: "Server error while retrieving dashboard report"
        });
    }
};