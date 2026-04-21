const express = require("express");
const {
  create,
  list,
  detail,
  update,
  remove,
} = require("../controllers/companyController");
const authMiddleware = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validationMiddleware");
const Joi = require("joi");

const companySchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(""),
  location: Joi.string().allow(""),
});

const router = express.Router();

router.get("/companies", list);
router.get("/companies/:id", detail);
router.post("/companies", authMiddleware, validate(companySchema), create);
router.put("/companies/:id", authMiddleware, validate(companySchema), update);
router.delete("/companies/:id", authMiddleware, remove);

module.exports = router;
