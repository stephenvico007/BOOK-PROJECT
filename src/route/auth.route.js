
import express from "express";

import {
    register,
    login,
    getProfile,
    adminTest
} from "../controller/auth.controller.js";

import validate from "../middleware/validate.middleware.js";
import {
    registerSchema,
    loginSchema
} from "../validation/auth.validation.js";

import protect from "../middleware/protect.middleware.js";
import isRole from "../middleware/role.middleware.js";

const router = express.Router();

// Register
router.post(
    "/register",
    validate(registerSchema),
    register
);

// Login
router.post(
    "/login",
    validate(loginSchema),
    login
);

// Get user profile
router.get(
    "/profile",
    protect,
    getProfile
);

// Admin test
router.get(
    "/admin-test",
    protect,
    isRole(["admin"]),
    adminTest
);

export default router;
