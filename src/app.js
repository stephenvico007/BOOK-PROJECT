import express from "express";
import cors from "cors";
import authRoute from "./route/auth.route.js";
import userRoute from "./route/user.route.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Christy & Victor Udoh Foundation API is running"
    });
});
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);

export default app;