import Joi from "joi";

export const onboardingRegisterValidator = Joi.object({
  admin: Joi.object({
    name: Joi.string().min(3).required(),

    email: Joi.string()
      .email({ tlds: { allow: false } })
      .required(),

    phone: Joi.string()
      .pattern(/^[0-9]{10}$/)
      .optional()
      .messages({
        "string.pattern.base": "Phone must be exactly 10 digits"
      }),

    password: Joi.string()
      .min(8)
      .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
      .required()
      .messages({
        "string.pattern.base":
          "Password must contain uppercase, lowercase, number and special character"
      })
  }).required(),

  organization: Joi.object({
    name: Joi.string().min(3).required(),

    industryType: Joi.string()
      .valid(
        "ENGINEERING_COLLEGE",
        "MANUFACTURING_FACTORY",
        "CORPORATE_OFFICE",
        "CONSTRUCTION_SITE",
        "HOSPITAL_HEALTHCARE"
      )
      .required(),

    numberOfGates: Joi.number().integer().min(1).required()
  }).required()
});
