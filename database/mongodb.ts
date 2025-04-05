import mongoose from "mongoose";

const DB_URI = process.env.DB_URI!; // Ensure this is in .env.local

if (!DB_URI) {
  throw new Error("Please define the DB_URI environment variable");
}

export const connectDB = async () => {
  try {
    if (mongoose.connection.readyState >= 1) return;
    await mongoose.connect(DB_URI);
    console.log("MongoDB Connected!");
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    throw new Error("Failed to connect to MongoDB");
  }
};
