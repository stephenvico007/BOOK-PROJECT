import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
    {
        donor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Donor",
            required: true
        },

        items: [
            {
                book: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Book",
                    required: true
                },

                quantity: {
                    type: Number,
                    required: true,
                    min: 1
                },

                condition: {
                    type: String,
                    enum: ["new", "good", "fair", "poor"],
                    default: "good"
                }
            }
        ],

        donationDate: {
            type: Date,
            default: Date.now
        },

        referenceNumber: {
            type: String,
            unique: true,
            required: true
        },

        totalBooks: {
            type: Number,
            default: 0,
            min: 0
        },

        notes: {
            type: String,
            trim: true
        },

        receivedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Donation = mongoose.model("Donation", donationSchema);

export default Donation;