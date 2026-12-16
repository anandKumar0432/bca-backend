
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import Admin from "../models/admin.model";
import { env } from "../config/env";

export const verifyAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authorization =
      typeof req.headers.authorization === "string"
        ? req.headers.authorization
        : "";
    const bearerToken =
      authorization.startsWith("Bearer ")
        ? authorization.slice(7).trim()
        : "";
    const token = req.cookies?.adminToken || bearerToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const decoded = jwt.verify(
      token,
      env.JWT_SECRET
    ) as JwtPayload;

    if (!decoded.sub || decoded.role !== "ADMIN") {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }

    const admin = await Admin.findOne({
      _id: decoded.sub,
      isActive: true,
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Admin not found or inactive",
      });
    }

    res.locals.admin = admin;
    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};
