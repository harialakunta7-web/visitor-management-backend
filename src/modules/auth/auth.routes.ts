import { Router } from "express";
import {
  loginController,
  refreshTokenController
} from "./auth.controller";
import {
  loginValidator,
  refreshTokenValidator
} from "./auth.validation";
import { validate } from "../../middlewares/validate.middleware";

const router = Router();

router.post("/auth/login", validate(loginValidator), loginController);
router.post(
  "/auth/refresh",
  validate(refreshTokenValidator),
  refreshTokenController
);

export default router;
