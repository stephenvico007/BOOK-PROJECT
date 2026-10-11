import express from "express";

import {
    getDashboardReport
} from "../controller/report.controller.js";

import protect from "../middleware/protect.middleware.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

router.get(
    "/dashboard",
    protect,
    isRole(["admin", "staff"]),
    getDashboardReport
);

export default router;