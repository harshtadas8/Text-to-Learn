import { logger } from "./logger.js";
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    logger.info(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    // Log the useful connection details as a single message so Winston and
    // Render retain them. Never include the URI because it contains secrets.
    const details = [error?.name, error?.code && `code=${error.code}`, error?.message]
      .filter(Boolean)
      .join(" | ");
    logger.error(`MongoDB connection error: ${details || "Unknown connection failure"}`);
    process.exit(1);
  }
};

export default connectDB;
