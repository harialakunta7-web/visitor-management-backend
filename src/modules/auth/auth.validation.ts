import Joi from "joi";

export const loginValidator = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const refreshTokenValidator = Joi.object({
  refreshToken: Joi.string().required()
});
