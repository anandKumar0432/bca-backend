
import mongoose from "mongoose";
import { env } from "./env";

export const connectDB = async (): Promise<void> => {
  await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10_000,
  });
  console.log("MongoDB connected successfully");
};
