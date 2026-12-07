import "dotenv/config";

import mongoose from "mongoose";

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = Number(process.env.PORT || 5000);

async function startServer() {
  try {
    if (
      !process.env.JWT_SECRET ||
      process.env.JWT_SECRET.length < 32
    ) {
      throw new Error(
        "Set a strong JWT_SECRET in backend/.env"
      );
    }

    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(
        `Backend running on http://localhost:${PORT}`
      );
    });

    async function shutdown() {
      server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
      });
    }

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

startServer();