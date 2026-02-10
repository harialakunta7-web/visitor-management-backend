import { Router } from "express";
import { registerSystemController } from "./onboarding.controller";
import { onboardingRegisterValidator } from "./onboarding.validation";
import { validate } from "../../middlewares/validate.middleware";

const router = Router();

router.post(
  "/onboarding/register",
  validate(onboardingRegisterValidator),
  registerSystemController
);

export default router;
