import Joi from "joi";

export const onboardingRegisterValidator = Joi.object({
  admin: Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
    password: Joi.string().min(8).required()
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
    numberOfGates: Joi.number().integer().min(1).required(),

    branches: Joi.array()
      .items(
        Joi.object({
          name: Joi.string().min(2).required(),
          address: Joi.string().optional(),
          branchCode: Joi.string().optional()
        })
      )
      .min(1)
      .required()
  }).required()
});
