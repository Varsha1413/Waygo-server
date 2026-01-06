import { Router } from "express";
import {
  forgotPassword,
  login,
  otpVerify,
  register,
  resetPassowrd,
} from "../controllers/auth.controller";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgotpassword", forgotPassword);
router.post("/otpVerify",otpVerify);
router.post("/resetPassowrd",resetPassowrd);

export default router;
