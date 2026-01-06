import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { CommonRes } from "../dtos/common";

export const register = async (req: Request, res: Response) => {
  try {
    const user = await AuthService.registerService(req.body);

    const response: CommonRes = {
      data: user,
      message: "User registered successfully",
      statusCode: 201,
    };

    return res.status(201).json(response);
  } catch (error: any) {
    if (error.message === "USER_ALREADY_EXISTS") {
      return res.status(400).json({
        data: null,
        message: "User already exists",
        statusCode: 400,
      });
    }

    return res.status(500).json({
      data: null,
      message: "Internal server error",
      statusCode: 500,
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.loginService(req.body);

    res.status(200).json({
      data: result,
      message: "LOGIN_SUCCESS",
      statusCode: 200,
    });
  } catch (error: any) {
    res.status(401).json({
      data: null,
      message: error.message,
      statusCode: 401,
    });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.forgotPasswordService(req.body);

    res.status(200).json({
      data: result,
      message: "OTP_SENT",
      statusCode: 200,
    });
  } catch (error: any) {
    res.status(500).json({
      data: null,
      message: error.message,
      statusCode: 500,
    });
  }
};

export const otpVerify = async (req: Request, res: Response) => {
  try {
    const token = req.query.token as string;
    const { otp } = req.body;
    if (token) {
      const result = await AuthService.optVerifyService(token, otp);

      res.status(200).json({
        data: result,
        message: "OTP_SENT",
        statusCode: 200,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      data: null,
      message: error.message,
      statusCode: 500,
    });
  }
};

export const resetPassowrd = async (req: Request, res: Response) => {
  try {
    const token = req.query.token as string;
    const { password } = req.body;
    const result = await AuthService.resetPasswordService(token, password);
    res.status(200).json({
      data: result,
      message: "PASSWORD_UPDATED_SUCCESSFULLY",
      statusCode: 200,
    });
  } catch (error: any) {
    res.status(500).json({
      data: null,
      message: error.message,
      statusCode: 500,
    });
  }
};
