const Joi = require("joi");

const registerSchema = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().min(1).required(),
  role: Joi.string().optional(),
});

module.exports = { registerSchema };
