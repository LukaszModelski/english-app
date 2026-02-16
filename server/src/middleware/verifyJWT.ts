import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Extend Express Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const verifyJWT = (req: Request, res: Response, next: NextFunction) => {
  const encodedJWT = req.query.jwt as string;

  if (encodedJWT) {
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not defined");
      return res.status(500).send({ message: "Server configuration error" });
    }

    try {
      const decoded = jwt.verify(encodedJWT, process.env.JWT_SECRET) as any;
      req.user = decoded.user;
      next();
    } catch (err) {
      res.status(401).send({ message: "Wrong or outdated JWT" }).end();
    }
  } else {
    res.status(401).send({ message: "No JWT in query param" }).end();
  }
};
