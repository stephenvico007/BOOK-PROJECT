
import bcrypt from "bcrypt";
import User from "../model/user.model.js";
import generateToken from "../utils/generateToken.js";


export const register = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        // Validate required fields
        if (!name || !email || !password || !phone) {
            return res.status(400).json({
                message: "Name, email, password and phone are required"
            });
        }

        // Validate name
        if (name.trim().length < 3 || name.trim().length > 50) {
            return res.status(400).json({
                message: "Name must be between 3 and 50 characters"
            });
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Validate email
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email"]

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please provide a valid email address"
            });
        }

        // Validate password
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        // Normalize phone
        const normalizedPhone = phone.trim();

        if (normalizedPhone.length < 7) {
            return res.status(400).json({
                message: "Please provide a valid phone number"
            });
        }

        // Check existing email or phone
        const existingUser = await User.findOne({
            $or: [
                { email: normalizedEmail },
                { phone: normalizedPhone }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                message: existingUser.email === normalizedEmail
                    ? "User with this email already exists"
                    : "User with this phone number already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            phone: normalizedPhone,
            role: "staff"
        });

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or phone number already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Validation failed",
                errors: Object.values(error.errors).map(err => err.message)
            });
        }

        return res.status(500).json({
            message: "Server error during registration"
        });
    }
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Verify password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Check account status
        if (!user.isActive) {
            return res.status(403).json({
                message: "Your account is inactive. Contact the administrator."
            });
        }

        // Check email verification
        if (!user.isEmailVerified) {
            return res.status(403).json({
                message: "Please verify your email before logging in."
            });
        }

        // Generate JWT
        const token = generateToken(user._id);

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Server error during login"
        });
    }
};


export const getProfile = async (req, res) => {
    try {
        return res.status(200).json({
            message: "Profile retrieved successfully",
            user: req.user
        });

    } catch (error) {
        console.error("Profile error:", error);

        return res.status(500).json({
            message: "Server error while retrieving profile"
        });
    }
};


export const adminTest = async (req, res) => {
    return res.status(200).json({
        message: "Admin access granted"
    });
};
