import express from "express";
import { getUsers, getUserById } from "../controller/user.controller.js";
import protect from "../middleware/protect.middleware.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

router.get(
    "/",
    protect,
    isRole(["admin"]),
    getUsers
);
router.get(
    "/:id",
    protect,
    isRole(["admin"]),
    getUserById
);

export default router;