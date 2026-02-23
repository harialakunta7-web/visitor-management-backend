import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET!;

/**
 * Extended Request Type
 */
export type AuthRequest = Request & {
  user: {
    userId: string;
    role: UserRole;
    organizationId: string;
  };
};

/**
 * Authenticate Middleware
 * Verifies JWT token and attaches user to request
 */
export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, ACCESS_SECRET) as any;

    (req as AuthRequest).user = decoded;

    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

/**
 * Require Admin Only
 */
export const requireAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authReq = req as AuthRequest;

  if (authReq.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Admin access required" });
  }

  next();
};

/**
 * Generic Role Authorization
 */
export const authorizeRole =
  (roles: UserRole[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    const authReq = req as AuthRequest;

    if (!authReq.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!roles.includes(authReq.user.role)) {
      return res.status(403).json({
        message: "Forbidden: Insufficient permissions"
      });
    }

    next();
  };
