import Donor from "../model/donor.model.js";
import mongoose from "mongoose";

export const createDonor = async (req, res) => {
    try {
        const {
            name,
            type,
            email,
            phone,
            address,
            organization,
            notes
        } = req.body;

        if (!name || !type) {
            return res.status(400).json({
                message: "Name and donor type are required"
            });
        }
        if (!["individual", "organization"].includes(type)) {
            return res.status(400).json({
            message: "Donor type must be individual or organization"
            });
        }
        if (email) {
            const existingDonor = await Donor.findOne({ email });

            if (existingDonor) {
                return res.status(409).json({
                    message: "A donor with this email already exists"
                });
            }
        }

        const donor = await Donor.create({
            name,
            type,
            email,
            phone,
            address,
            organization,
            notes
        });

        res.status(201).json({
            message: "Donor created successfully",
            donor
        });
    } catch (error) {
        console.error("Create donor error:", error);

        res.status(500).json({
            message: "Server error while creating donor"
        });
    }
};

export const getDonors = async (req, res) => {
    try {
        const donors = await Donor.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Donors retrieved successfully",
            count: donors.length,
            donors
        });
    } catch (error) {
        console.error("Get donors error:", error);

        res.status(500).json({
            message: "Server error while retrieving donors"
        });
    }
};

export const getDonorById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid donor ID"
            });
        }

        const donor = await Donor.findById(id);

        if (!donor) {
            return res.status(404).json({
                message: "Donor not found"
            });
        }

        res.status(200).json({
            message: "Donor retrieved successfully",
            donor
        });
    } catch (error) {
        console.error("Get donor error:", error);

        res.status(500).json({
            message: "Server error while retrieving donor"
        });
    }
};

export const updateDonor = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            type,
            email,
            phone,
            address,
            organization,
            notes
        } = req.body || {};

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid donor ID"
            });
        }

        const donor = await Donor.findById(id);

        if (!donor) {
            return res.status(404).json({
                message: "Donor not found"
            });
        }

        if (type !== undefined) {
            if (!["individual", "organization"].includes(type)) {
                return res.status(400).json({
                    message: "Donor type must be individual or organization"
                });
            }

            donor.type = type;
        }

        if (email !== undefined && email !== donor.email) {
            const existingDonor = await Donor.findOne({
                email,
                _id: { $ne: id }
            });

            if (existingDonor) {
                return res.status(409).json({
                    message: "A donor with this email already exists"
                });
            }

            donor.email = email;
        }

        if (name !== undefined) donor.name = name;
        if (phone !== undefined) donor.phone = phone;
        if (address !== undefined) donor.address = address;
        if (organization !== undefined) donor.organization = organization;
        if (notes !== undefined) donor.notes = notes;

        await donor.save();

        res.status(200).json({
            message: "Donor updated successfully",
            donor
        });
    } catch (error) {
        console.error("Update donor error:", error);

        res.status(500).json({
            message: "Server error while updating donor"
        });
    }
};

export const deleteDonor = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid donor ID"
            });
        }

        const donor = await Donor.findById(id);

        if (!donor) {
            return res.status(404).json({
                message: "Donor not found"
            });
        }

        donor.isActive = false;

        await donor.save();

        res.status(200).json({
            message: "Donor deactivated successfully"
        });
    } catch (error) {
        console.error("Delete donor error:", error);

        res.status(500).json({
            message: "Server error while deactivating donor"
        });
    }
};

export const restoreDonor = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid donor ID"
            });
        }

        const donor = await Donor.findById(id);

        if (!donor) {
            return res.status(404).json({
                message: "Donor not found"
            });
        }

        donor.isActive = true;

        await donor.save();

        res.status(200).json({
            message: "Donor restored successfully",
            donor
        });
    } catch (error) {
        console.error("Restore donor error:", error);

        res.status(500).json({
            message: "Server error while restoring donor"
        });
    }
};