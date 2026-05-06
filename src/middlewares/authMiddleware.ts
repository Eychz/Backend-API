import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "@/lib/jwt.js";

export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Check Authorization header first, then fallback to cookies
  let token = "";
  const authHeader = req.headers.authorization;

  if (authHeader && typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else if (req.cookies && req.cookies.accessToken) {
    token = req.cookies.accessToken;
  }

  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }

  const payload = verifyAccessToken(token);

  if (!payload) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }

  (req as any).user = payload;
  next();
};
