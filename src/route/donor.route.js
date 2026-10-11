import express from "express";
import { createDonor, getDonors, getDonorById, updateDonor, deleteDonor, restoreDonor } from "../controller/donor.controller.js";
import protect from "../middleware/protect.middleware.js";
import validate from "../middleware/validate.middleware.js";
import { createDonorSchema } from "../validation/donor.validation.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    isRole(["admin", "staff"]),
    validate(createDonorSchema),
    createDonor
);
router.get(
    "/",
    protect,
    isRole(["admin", "staff"]),
    getDonors
);
router.get(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    getDonorById
);
router.patch(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    updateDonor
);
router.delete(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    deleteDonor
);
router.patch(
    "/:id/restore",
    protect,
    isRole(["admin"]),
    restoreDonor
);

export default router;