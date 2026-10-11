import mongoose from "mongoose";
import slugify from "slugify";
import Beneficiary from "../model/beneficiary.model.js";

export const createBeneficiary = async (req, res) => {
    try {
        const {
            name,
            type,
            contactPerson,
            phone,
            email,
            address,
            location,
            notes
        } = req.body;

        if (!name || !type) {
            return res.status(400).json({
                message: "Name and beneficiary type are required"
            });
        }

        if (!["school", "library", "organization", "community"].includes(type)) {
            return res.status(400).json({
                message: "Beneficiary type must be school, library, organization or community"
            });
        }

        const slug = slugify(name, {
            lower: true,
            strict: true
        });

        const existingBeneficiary = await Beneficiary.findOne({ slug });

        if (existingBeneficiary) {
            return res.status(409).json({
                message: "A beneficiary with this name already exists"
            });
        }

        const beneficiary = await Beneficiary.create({
            name,
            slug,
            type,
            contactPerson,
            phone,
            email,
            address,
            location,
            notes
        });

        res.status(201).json({
            message: "Beneficiary created successfully",
            beneficiary
        });

    } catch (error) {
        console.error("Create beneficiary error:", error);

        res.status(500).json({
            message: "Server error while creating beneficiary"
        });
    }
};

export const getBeneficiaries = async (req, res) => {
    try {
        const beneficiaries = await Beneficiary.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Beneficiaries retrieved successfully",
            count: beneficiaries.length,
            beneficiaries
        });

    } catch (error) {
        console.error("Get beneficiaries error:", error);

        res.status(500).json({
            message: "Server error while retrieving beneficiaries"
        });
    }
};

export const getBeneficiaryById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid beneficiary ID"
            });
        }

        const beneficiary = await Beneficiary.findById(id);

        if (!beneficiary) {
            return res.status(404).json({
                message: "Beneficiary not found"
            });
        }

        res.status(200).json({
            message: "Beneficiary retrieved successfully",
            beneficiary
        });

    } catch (error) {
        console.error("Get beneficiary error:", error);

        res.status(500).json({
            message: "Server error while retrieving beneficiary"
        });
    }
};

export const getBeneficiaryBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const beneficiary = await Beneficiary.findOne({ slug });

        if (!beneficiary) {
            return res.status(404).json({
                message: "Beneficiary not found"
            });
        }

        res.status(200).json({
            message: "Beneficiary retrieved successfully",
            beneficiary
        });

    } catch (error) {
        console.error("Get beneficiary by slug error:", error);

        res.status(500).json({
            message: "Server error while retrieving beneficiary"
        });
    }
};

export const updateBeneficiary = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            type,
            contactPerson,
            phone,
            email,
            address,
            location,
            notes
        } = req.body || {};

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid beneficiary ID"
            });
        }

        const beneficiary = await Beneficiary.findById(id);

        if (!beneficiary) {
            return res.status(404).json({
                message: "Beneficiary not found"
            });
        }

        if (name !== undefined && name !== beneficiary.name) {
            const newSlug = slugify(name, {
                lower: true,
                strict: true
            });

            const existingBeneficiary = await Beneficiary.findOne({
                slug: newSlug,
                _id: { $ne: id }
            });

            if (existingBeneficiary) {
                return res.status(409).json({
                    message: "A beneficiary with this name already exists"
                });
            }

            beneficiary.name = name;
            beneficiary.slug = newSlug;
        }

        if (type !== undefined) {
            if (!["school", "library", "organization", "community"].includes(type)) {
                return res.status(400).json({
                    message: "Invalid beneficiary type"
                });
            }

            beneficiary.type = type;
        }

        if (contactPerson !== undefined) beneficiary.contactPerson = contactPerson;
        if (phone !== undefined) beneficiary.phone = phone;
        if (email !== undefined) beneficiary.email = email;
        if (address !== undefined) beneficiary.address = address;
        if (location !== undefined) beneficiary.location = location;
        if (notes !== undefined) beneficiary.notes = notes;

        await beneficiary.save();

        res.status(200).json({
            message: "Beneficiary updated successfully",
            beneficiary
        });

    } catch (error) {
        console.error("Update beneficiary error:", error);

        res.status(500).json({
            message: "Server error while updating beneficiary"
        });
    }
};

export const deleteBeneficiary = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid beneficiary ID"
            });
        }

        const beneficiary = await Beneficiary.findById(id);

        if (!beneficiary) {
            return res.status(404).json({
                message: "Beneficiary not found"
            });
        }

        beneficiary.isActive = false;

        await beneficiary.save();

        res.status(200).json({
            message: "Beneficiary deactivated successfully"
        });

    } catch (error) {
        console.error("Delete beneficiary error:", error);

        res.status(500).json({
            message: "Server error while deactivating beneficiary"
        });
    }
};

export const restoreBeneficiary = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid beneficiary ID"
            });
        }

        const beneficiary = await Beneficiary.findById(id);

        if (!beneficiary) {
            return res.status(404).json({
                message: "Beneficiary not found"
            });
        }

        beneficiary.isActive = true;

        await beneficiary.save();

        res.status(200).json({
            message: "Beneficiary restored successfully",
            beneficiary
        });

    } catch (error) {
        console.error("Restore beneficiary error:", error);

        res.status(500).json({
            message: "Server error while restoring beneficiary"
        });
    }
};