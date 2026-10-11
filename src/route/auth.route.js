import express from "express";
import { register, login, getProfile, adminTest,  } from "../controller/auth.controller.js";
import validate from "../middleware/validate.middleware.js";
import { registerSchema, loginSchema } from "../validation/auth.validation.js";
import protect from "../middleware/protect.middleware.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", protect, getProfile);
router.get(
    "/admin-test",
    protect,
    isRole(["admin"]),
    adminTest
);
router.post(
    "/register",
    validate(registerSchema),
    register
);
router.post(
    "/login",
    validate(loginSchema),
    login
);
export default router;