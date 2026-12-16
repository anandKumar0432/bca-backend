
import type { Request, Response } from "express";
import AdmissionEnquiry from "../models/admission-enquiry.model";
import mongoose from "mongoose";

// POST: Submit enquiry (PUBLIC)
export const createEnquiry = async (
  req: Request,
  res: Response
) => {
  try {
    const body = req.body as Record<string, unknown>;
    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    const mobileNumber =
      typeof body.mobileNumber === "string" ? body.mobileNumber.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const aadhaarNumber =
      typeof body.aadhaarNumber === "string"
        ? body.aadhaarNumber.trim()
        : "";
    const courseInterestedIn =
      typeof body.courseInterestedIn === "string"
        ? body.courseInterestedIn.trim()
        : "";
    const city = typeof body.city === "string" ? body.city.trim() : "";

    if (
      !fullName ||
      !mobileNumber ||
      !email ||
      !aadhaarNumber ||
      !courseInterestedIn ||
      !city
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (fullName.length > 100 || city.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Name or city is too long",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address",
      });
    }

    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mobile number",
      });
    }

    if (!/^\d{12}$/.test(aadhaarNumber)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Aadhaar number",
      });
    }

    const enquiry = await AdmissionEnquiry.create({
      fullName,
      mobileNumber,
      email,
      aadhaarNumber,
      courseInterestedIn,
      city,
    });

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      data: {
        id: enquiry._id,
        fullName: enquiry.fullName,
      },
    });
  } catch (error) {
    console.error("Create enquiry error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit enquiry",
    });
  }
};

// GET: All enquiries (ADMIN ONLY)
export const getAllEnquiries = async (
  req: Request,
  res: Response
) => {
  try {
    const rawPage = req.query.page;
    const rawLimit = req.query.limit;
    const rawSearch = req.query.search;

    const page = typeof rawPage === "string" ? Number(rawPage) : 1;
    const limit = typeof rawLimit === "string" ? Number(rawLimit) : 10;

    if (rawSearch !== undefined && typeof rawSearch !== "string") {
      return res.status(400).json({
        success: false,
        message: "Search must be a single string",
      });
    }

    const search = rawSearch?.trim() ?? "";

    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 100 ||
      search.length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Page must be positive, limit must be between 1 and 100, and search must be at most 100 characters",
      });
    }

    const skip = (page - 1) * limit;
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const filter = search
      ? {
          $or: [
            { fullName: { $regex: escapedSearch, $options: "i" } },
            { mobileNumber: { $regex: escapedSearch, $options: "i" } },
            { email: { $regex: escapedSearch, $options: "i" } },
            { courseInterestedIn: { $regex: escapedSearch, $options: "i" } },
            { city: { $regex: escapedSearch, $options: "i" } },
          ],
        }
      : {};

    const [enquiries, totalItems] = await Promise.all([
      AdmissionEnquiry.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      AdmissionEnquiry.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    return res.status(200).json({
      success: true,
      count: totalItems,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages,
        returnedItems: enquiries.length,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
      data: enquiries,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch enquiries",
    });
  }
};

// GET: Single enquiry (ADMIN ONLY)
export const getEnquiryById = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID",
      });
    }

    const enquiry = await AdmissionEnquiry.findById(id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch enquiry",
    });
  }
};

// DELETE: Enquiry (ADMIN ONLY)
export const deleteEnquiry = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID",
      });
    }

    const enquiry = await AdmissionEnquiry.findByIdAndDelete(id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete enquiry",
    });
  }
};
