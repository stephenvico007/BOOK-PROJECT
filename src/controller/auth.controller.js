import bcrypt from "bcrypt";
import User from "../model/user.model.js";
import generateToken from "../utils/generateToken.js";

export const register = async (req, res) => {
    try {
       const { name, email, password, phone } = req.body;

        if (!name || !email || !password || !phone) {
    return res.status(400).json({
        message: "Name, email, password and phone are required"
    });
}

if (password.length < 8) {
    return res.status(400).json({
        message: "Password must be at least 8 characters"
    });
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
    return res.status(400).json({
        message: "Please provide a valid email address"
    });
}

if (phone.length < 7) {
    return res.status(400).json({
        message: "Please provide a valid phone number"
    });
}

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "User with this email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            role: "staff"
        });

        res.status(201).json({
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

        res.status(500).json({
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

if (password.length < 8) {
    return res.status(400).json({
        message: "Password must be at least 8 characters"
    });
}

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = generateToken(user._id)

        res.status(200).json({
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

        res.status(500).json({
            message: "Server error during login"
        });
    }
};

export const getProfile = async (req, res) => {
    res.status(200).json({
        message: "Profile retrieved successfully",
        user: req.user
    });
};

export const adminTest = async (req, res) => {
    res.status(200).json({
        message: "Admin access granted"
    });
};

