import express from "express";

import {
    createDonation,
    getDonations,
    getDonationById
} from "../controller/donation.controller.js";
import validate from "../middleware/validate.middleware.js";
import { createDonationSchema } from "../validation/donation.validation.js";
import protect from "../middleware/protect.middleware.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    isRole(["admin", "staff"]),
    validate(createDonationSchema),
    createDonation
);

router.get(
    "/",
    protect,
    isRole(["admin", "staff"]),
    getDonations
);

router.get(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    getDonationById
);

export default router;