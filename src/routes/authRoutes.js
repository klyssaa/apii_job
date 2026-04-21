const express = require("express");
const {
  register,
  login,
  refreshToken,
  logout,
  getUserProfile,
} = require("../controllers/authController");
const validate = require("../middlewares/validationMiddleware");
const { registerSchema } = require("../validations/userValidation");

const router = express.Router();

router.post("/users", validate(registerSchema), register);
router.post("/authentications", login);
router.put("/authentications", refreshToken);
router.delete("/authentications", logout);
router.get("/users/:id", getUserProfile);

module.exports = router;
