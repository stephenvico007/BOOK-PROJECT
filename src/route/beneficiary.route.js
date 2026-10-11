import express from "express";

import {
    createBeneficiary,
    getBeneficiaries,
    getBeneficiaryById,
    getBeneficiaryBySlug,
    updateBeneficiary,
    deleteBeneficiary,
    restoreBeneficiary
} from "../controller/beneficiary.controller.js";
import validate from "../middleware/validate.middleware.js";
import { createBeneficiarySchema } from "../validation/beneficiary.validation.js";
import protect from "../middleware/protect.middleware.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    isRole(["admin", "staff"]),
    validate(createBeneficiarySchema),
    createBeneficiary
);

router.get(
    "/",
    protect,
    isRole(["admin", "staff"]),
    getBeneficiaries
);

router.get(
    "/slug/:slug",
    protect,
    isRole(["admin", "staff"]),
    getBeneficiaryBySlug
);

router.get(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    getBeneficiaryById
);

router.patch(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    updateBeneficiary
);

router.delete(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    deleteBeneficiary
);

router.patch(
    "/:id/restore",
    protect,
    isRole(["admin"]),
    restoreBeneficiary
);

export default router;