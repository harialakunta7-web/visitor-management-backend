import Joi from "joi";

export const createUserValidator = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().optional(),
  role: Joi.string()
    .valid("APPROVER", "SECURITY")
    .required()
});
