import express from "express";

import {
    createDistribution,
    getDistributions,
    getDistributionById
} from "../controller/distribution.controller.js";
import validate from "../middleware/validate.middleware.js";
import {
    createDistributionSchema
} from "../validation/distribution.validation.js";
import protect from "../middleware/protect.middleware.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    isRole(["admin", "staff"]),
    validate(createDistributionSchema),
    createDistribution
);

router.get(
    "/",
    protect,
    isRole(["admin", "staff"]),
    getDistributions
);

router.get(
    "/:id",
    protect,
    isRole(["admin", "staff"]),
    getDistributionById
);

export default router;