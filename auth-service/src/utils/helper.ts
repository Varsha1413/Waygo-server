import jwt, { JwtPayload } from "jsonwebtoken";

export interface DecodedToken extends JwtPayload {
  userId: number;
  email: string;
  role?: string;
}

export const DecodeToken = (token: string): DecodedToken => {
  if (!token) {
    throw new Error("TOKEN_MISSING");
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as DecodedToken;

    return decoded;
  } catch (error) {
    throw new Error("INVALID_OR_EXPIRED_TOKEN");
  }
};
