import mongoose from "mongoose";

const beneficiarySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
                  minlength: 3,
      maxlength: 50,
            trim: true
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        type: {
            type: String,
            enum: ["school", "library", "organization", "community"],
            required: true
        },

        contactPerson: {
            type: String,
            trim: true
        },

        phone: {
            type: String,
            trim: true
        },

        email: {
            type: String,
            trim: true,
            lowercase: true
        },

        address: {
            type: String,
            trim: true
        },

        location: {
            type: String,
            trim: true
        },

        notes: {
            type: String,
            trim: true
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Beneficiary = mongoose.model("Beneficiary", beneficiarySchema);

export default Beneficiary;