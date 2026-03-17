const express = require("express");
const {
    register,
    login,
    refresh,
    logout,
    forgetPassword,
    resetPassword
} = require("../controllers/authController");

const router = express.Router();

router.post("/register",register);
router.post("/login",login);
router.post("/refresh",refresh);
router.post("/logout",logout);
router.post("/forgot-password",forgetPassword);
router.post("/reset-password/:token",resetPassword);

module.exports = router;

