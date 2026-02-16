import mongoose from "mongoose";

const wordSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    attempts: {
      type: Number,
      required: true,
      default: 0,
    },
    successfulAttempts: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { timestamps: true }
);

// Ensure unique words per user
wordSchema.index({ name: 1, userId: 1 }, { unique: true });

export const Word = mongoose.model("word", wordSchema);
