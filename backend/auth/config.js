import jwt from "jsonwebtoken";

export const AUTH_COOKIE_NAME = "ideaverse_token";
export const AUTH_TOKEN_LIFETIME = "1d";
const AUTH_COOKIE_MAX_AGE = 24 * 60 * 60 * 1000;

export const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.trim().length < 32) {
    throw new Error("JWT_SECRET must be configured with at least 32 characters");
  }

  return secret;
};

export const validateAuthConfig = () => {
  getJwtSecret();
};

export const createAuthToken = (userId) =>
  jwt.sign({}, getJwtSecret(), {
    subject: String(userId),
    expiresIn: AUTH_TOKEN_LIFETIME,
    algorithm: "HS256"
  });

export const verifyAuthToken = (token) =>
  jwt.verify(token, getJwtSecret(), { algorithms: ["HS256"] });

export const getAuthCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: AUTH_COOKIE_MAX_AGE,
  path: "/api"
});
