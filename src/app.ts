
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import enquiryRoutes from "./routes/enquiry.routes";
import adminAuthRoutes from "./routes/admin-auth.routes";
import { env } from "./config/env";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: env.CLIENT_URL.split(",").map((origin) => origin.trim()).filter(Boolean),
    credentials: true,
  })
);

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running successfully",
  });
});

// Routes
app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/admin", adminAuthRoutes);
app.use("/api/enquiry", enquiryRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(
  (
    error: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error("Unhandled API error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
);

export default app;
