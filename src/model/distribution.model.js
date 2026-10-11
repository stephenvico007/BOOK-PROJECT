import mongoose from "mongoose";

const distributionSchema = new mongoose.Schema(
    {
        beneficiary: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Beneficiary",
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
                }
            }
        ],

        distributionDate: {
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

        destination: {
            type: String,
            trim: true
        },

        notes: {
            type: String,
            trim: true
        },

        distributedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Distribution = mongoose.model(
    "Distribution",
    distributionSchema
);

export default Distribution;