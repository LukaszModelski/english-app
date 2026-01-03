import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const serverConfig = {
  port: process.env.PORT || 3001,
};

app.use(cors());
app.use(express.json());

app.get("/test", (_req, res) => {
  res.json({ message: "Test response from English App." });
});

const startServer = async () => {
  try {
    app.listen(serverConfig.port, () => {
      console.log(`Server is running at port ${serverConfig.port}`);
    });
  } catch (err) {
    console.error(err);
  }
};

startServer();
