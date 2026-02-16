import mongoose from "mongoose";

export const connectDB = async () => {
  if (!process.env.DB_URL) {
    throw new Error("DB_URL is not defined in environment variables");
  }
  return mongoose.connect(process.env.DB_URL);
};
