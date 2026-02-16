import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./utils/connectDB.js";
import wordRouter from "./resources/word/word.router.js";
import { verifyJWT } from "./middleware/verifyJWT.js";

dotenv.config();

const app = express();

const serverConfig = {
  port: process.env.PORT || 3000,
};

app.use(cors());
app.use(express.json());

app.use("/api/word", verifyJWT, wordRouter);

app.get("/healthcheck", (_req, res) => {
  res.status(200).json({ message: "Test response from English App." });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(serverConfig.port, () => {
      console.log(`Server is running at port ${serverConfig.port}`);
    });
  } catch (err) {
    console.error(err);
  }
};

startServer();
