import mongoose from "mongoose";

export async function connectDB() {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error("MONGO_URI required");
    }

    const conn = await mongoose.connect(mongoUri);

    console.log("MongoDB Connected", conn.connection.host);
  } catch (error) {
    console.log("MongoDb connection Error:", error.message);
    process.exit(1);
  }
}
