import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import express from "express";
import donorRoute from "./route/donor.route.js";
import cors from "cors";
import authRoute from "./route/auth.route.js";
import userRoute from "./route/user.route.js";
import bookRoute from "./route/book.route.js";
import donationRoute from "./route/donation.route.js";
import beneficiaryRoute from "./route/beneficiary.route.js";
import distributionRoute from "./route/distribution.route.js";
import inventoryRoute from "./route/inventory.route.js";
import reportRoute from "./route/report.route.js";
import upload from "./middleware/upload.middleware.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Christy & Victor Udoh Foundation API is running"
    });
});
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/donors", donorRoute);
app.use("/api/books", bookRoute);
app.use("/api/donations", donationRoute);
app.use("/api/beneficiaries", beneficiaryRoute);
app.use("/api/distributions", distributionRoute);
app.use("/api/inventory", inventoryRoute);
app.use("/api/reports", reportRoute);
app.post("/api/test-upload", upload.single("image"), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No image uploaded"
            });
        }

        res.status(200).json({
            message: "Image uploaded successfully",
            image: {
                url: req.file.path,
                publicId: req.file.filename
            }
        });
    } catch (error) {
        console.error("Upload test error:", error);

        res.status(500).json({
            message: "Image upload failed"
        });
    }
});

export default app;