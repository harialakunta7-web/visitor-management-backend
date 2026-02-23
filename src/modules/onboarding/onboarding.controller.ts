import { Request, Response } from "express";
import { registerSystemService } from "./onboarding.service";

export const registerSystemController = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await registerSystemService(req.body);

    return res.status(201).json({
      message: "Organization onboarding completed successfully",
      data: result
    });
  } catch (error: any) {
    return res.status(400).json({
      message: error.message
    });
  }
};
