import mongoose from "mongoose";

const donorSchema = new mongoose.Schema(
    {
         name: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 50,
      trim: true,
    },
        type: {
            type: String,
            enum: ["individual", "organization"],
            required: true,
        },

         email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

        phone: {
            type: String,
            trim: true
        },

        address: {
            type: String,
            trim: true
        },

        organization: {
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

const Donor = mongoose.model("Donor", donorSchema);

export default Donor;