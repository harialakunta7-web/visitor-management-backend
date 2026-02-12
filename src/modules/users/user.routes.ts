import { Router } from "express";
import { updateUserValidator } from "./user.validation";
import {
  createUserController,
  deactivateUserController,
  listUsersController,
  updateUserController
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
  "/admin/users",
  validate(createUserValidator),
  createUserController
);

router.get("/admin/users", listUsersController);


router.patch(
  "/admin/users/:id",
  authenticate,
  requireAdmin,
  validate(updateUserValidator),
  updateUserController
);

router.patch(
  "/admin/users/:id/deactivate",
  authenticate,
  requireAdmin,
  deactivateUserController
);

export default router;
