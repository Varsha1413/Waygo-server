import { AppDataSource } from "../../src/config/data-source";
import { User } from "../entities/user";
import bcrypt from "bcrypt";
import * as jwt from "jsonwebtoken";
import { OTP_or_token_Expire_At, Token_Expire_At } from "../utils/constant";
import { DecodeToken } from "../utils/helper";

const userRepo = AppDataSource.getRepository(User);

export class AuthService {
  static async registerService(data: { email: string; password: string }) {
    const { email, password } = data;

    const existingUser = await userRepo.findOne({
      where: { email },
    });

    if (existingUser) {
      throw new Error("USER_ALREADY_EXISTS");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = userRepo.create({
      email,
      password: hashedPassword,
    });

    return await userRepo.save(user);
  }

  static async loginService(data: { email: string; password: string }) {
    const { email, password } = data;
    const existingUser = await userRepo.findOne({
      where: { email },
    });

    if (!existingUser) {
      throw new Error("USER_NOT_EXISTS");
    }
    const isPasswordMatched = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!isPasswordMatched) {
      throw new Error("INVALID_CREDENTIALS");
    }
    const token = jwt.sign(
      {
        userId: existingUser.id,
        email: existingUser.email,
        role: existingUser.role,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "1h",
      }
    );
    existingUser.token = token;
    existingUser.token_expire_at = new Date(Date.now() + Token_Expire_At);
    await userRepo.save(existingUser);
    return {
      token,
    };
  }

  static async forgotPasswordService(data: { email: string }) {
    const { email } = data;
    const user = await userRepo.findOne({ where: { email } });
    if (user) {
      const opt = Math.floor(100000 + Math.random() * 900000);

      const token = jwt.sign(
        {
          userId: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET!,
        {
          expiresIn: "1h",
        }
      );
      user.otp_token = token;
      user.otp_token_expire_at = new Date(Date.now() + OTP_or_token_Expire_At);
      user.opt = opt;
      user.otp_expire_at = new Date(Date.now() + OTP_or_token_Expire_At);
      await userRepo.save(user);
      return token;
    }
  }

  static async optVerifyService(token: string, otp: number) {
    const isTokenValid = await jwt.verify(token, process.env.JWT_SECRET!);
    if (!isTokenValid) {
      throw new Error("TOKEN_IS_NOT_VALID");
    }
    const data = await DecodeToken(token);
    const user = await userRepo.findOne({ where: { id: data.userId } });
    if (user) {
      if (user.otp_token_expire_at < new Date(Date.now())) {
        throw new Error("TOKEN_EXPIRED");
      }
      if (!otp) {
        throw new Error("OTP_NOT_FOUND");
      }
      if (user.otp_expire_at < new Date(Date.now())) {
        throw new Error("OTP_INVALID");
      }
      const token = jwt.sign(
        {
          userId: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET!,
        {
          expiresIn: "1h",
        }
      );
      user.reset_token = token;
      user.reset_token_expire_at = new Date(
        Date.now() + OTP_or_token_Expire_At
      );
      await userRepo.save(user);
      return token;
    }
  }
  
  static async resetPasswordService(token: string, password: string) {
    const isTokenValid = await DecodeToken(token);
    if (!isTokenValid) {
      throw new Error("TOKEN_IS_INVALID");
    }
    const user = await userRepo.findOne({ where: { id: isTokenValid.userId } });
    if (user) {
      if (user.reset_token_expire_at < new Date(Date.now())) {
        throw new Error("TOKEN_EXPIRED");
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      user.password = hashedPassword;
      await userRepo.save(user);
    }
  }
}
