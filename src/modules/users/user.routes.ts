import { Router } from "express";
import {
  createUserController,
  listUsersController
} from "./user.controller";
import { createUserValidator } from "./user.validation";
import { validate } from "../../middlewares/validate.middleware";
import {
  authenticate,
  requireAdmin
} from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticate, requireAdmin);

router.post(
  "/users",
  validate(createUserValidator),
  createUserController
);

router.get("/users", listUsersController);

export default router;
