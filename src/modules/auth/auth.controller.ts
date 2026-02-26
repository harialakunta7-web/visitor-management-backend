import { Request, Response } from "express";
import {
  loginService,
  refreshTokenService
} from "./auth.service";

export const loginController = async (
  req: Request,
  res: Response
) => {
  try {

    const result = await loginService(req.body);

    return res.status(200).json({
      message: "Login successful",
      data: result
    });

  } catch (error: any) {
    return res.status(401).json({
      message: error.message
    });
  }
};

export const refreshTokenController = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await refreshTokenService(req.body);
    return res.status(200).json({
      message: "Token refreshed",
      data: result
    });
  } catch (error: any) {
    return res.status(401).json({
      message: error.message
    });
  }
};
