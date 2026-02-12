import Joi from "joi";

export const createUserValidator = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().optional(),
  role: Joi.string()
    .valid("APPROVER", "SECURITY")
    .required()
});
export const updateUserValidator = Joi.object({
  name: Joi.string().min(3).optional(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
  role: Joi.string()
    .valid("SECURITY", "APPROVER")
    .optional()
});
