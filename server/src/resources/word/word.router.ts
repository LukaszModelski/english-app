import { Router } from "express";
import { Word } from "./word.model.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, attempts, successfulAttempts, userId } = req.body;

    // Optional: Validate that req.user.id matches req.body.userId if stricter security is needed
    // For now assuming the client sends the correct userId matching the token or just using the body

    const word = await Word.create({
      name,
      attempts,
      successfulAttempts,
      userId,
    });

    res.status(201).json({ data: word });
  } catch (e: any) {
    if (e.code === 11000) {
      res
        .status(400)
        .json({ message: "Word already exists for this user." })
        .end();
    } else {
      console.error(e);
      res.status(400).end();
    }
  }
});

export default router;
