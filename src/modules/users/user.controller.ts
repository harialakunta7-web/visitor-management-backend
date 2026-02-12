import { Request, Response } from "express";
import {
  createUserService,
  listUsersService,
  updateUserService,
  deactivateUserService
} from "./user.service";
import { UserRole } from "@prisma/client";

// ✅ Local extended request type
type AuthRequest = Request & {
  user: {
    userId: string;
    role: UserRole;
    organizationId: string;
  };
};

export const createUserController = async (
  req: Request,
  res: Response
) => {
  try {
    const authReq = req as AuthRequest;
    const organizationId = authReq.user.organizationId;

    const user = await createUserService(
      authReq.body,
      organizationId
    );

    res.status(201).json({
      message: "User created successfully",
      data: user
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const listUsersController = async (
  req: Request,
  res: Response
) => {
  try {
    const authReq = req as AuthRequest;
    const organizationId = authReq.user.organizationId;

    const users = await listUsersService(organizationId);

    res.status(200).json({
      message: "Users fetched successfully",
      data: users
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
export const updateUserController = async (req: any, res: any) => {
  try {
    const organizationId = req.user.organizationId;
    const { id } = req.params;

    const updatedUser = await updateUserService(
      id,
      organizationId,
      req.body
    );

    return res.status(200).json({
      message: "User updated successfully",
      data: updatedUser
    });
  } catch (error: any) {
    return res.status(400).json({
      message: error.message
    });
  }
};

export const deactivateUserController = async (req: any, res: any) => {
  try {
    const organizationId = req.user.organizationId;
    const { id } = req.params;

    const result = await deactivateUserService(id, organizationId);

    return res.status(200).json({
      message: "User deactivated successfully",
      data: result
    });
  } catch (error: any) {
    return res.status(400).json({
      message: error.message
    });
  }
};
