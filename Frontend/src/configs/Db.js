import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongodbURI = process.env.MONGODB_URI;

    if (!mongodbURI) {
      throw new Error("MONGODB_URI environment variable not set");
    }

    // FIX → remove space from database name
    await mongoose.connect(`${mongodbURI}/Resume_Builder`);

    console.log("Database connected successfully 😎😎");
  } catch (error) {
    console.error("Error connecting to the database:", error.message);
  }
};

export default connectDB;
