import mongoose from "mongoose";
import "dotenv/config";

export const connection = async (): Promise<void> => {
  const MONGODB_URL = process.env.MONGODB_URL;
  if (!MONGODB_URL) {
    console.error("MISSING MONGODB_URL IN ENV");
    throw new Error("MISSING MONGODB_URL");
  }

  try {
    await mongoose.connect(MONGODB_URL);
    console.log("Connected to database");
  } catch (err: unknown) {
    console.log("An error have occurred");
    throw err;
  }
};
