import jwt from "jsonwebtoken";
import env from 'dotenv'
env.config()
const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET;
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET;


if (!ACCESS_SECRET || !REFRESH_SECRET) {
  throw new Error("JWT secrets are missing");
}

export const generateAccessToken = (userId: string) => {
  return jwt.sign(
    { userId, type: "access" },
    ACCESS_SECRET,
    { expiresIn: "15m" }
  );
};

export const generateRefreshToken = (userId: string) => {
  return jwt.sign(
    { userId, type: "refresh" },
    REFRESH_SECRET,
    { expiresIn: "7d" }
  );
};

export const verifyAccessToken = (token: string) => {
  const decoded = jwt.verify(token, ACCESS_SECRET);

  if (typeof decoded === "string" || decoded.type !== "access") {
    throw new Error("Invalid access token");
  }

  return decoded;
};

export const verifyRefreshToken = (token: string) => {
  const decoded = jwt.verify(token, REFRESH_SECRET);

  if (typeof decoded === "string" || decoded.type !== "refresh") {
    throw new Error("Invalid refresh token");
  }

  return decoded;
};
