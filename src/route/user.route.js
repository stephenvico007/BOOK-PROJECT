import express from "express";
import { getUsers, getUserById, updateUser, deleteUser, restoreUser } from "../controller/user.controller.js";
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
router.patch(
    "/:id",
    protect,
    isRole(["admin"]),
    updateUser
);
router.delete(
    "/:id",
    protect,
    isRole(["admin"]),
    deleteUser
);
router.patch(
    "/:id/restore",
    protect,
    isRole(["admin"]),
    restoreUser
);
export default router;