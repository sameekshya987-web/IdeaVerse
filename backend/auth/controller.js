import bcrypt from "bcrypt";
import User from "../models/User.js";
import {
  AUTH_COOKIE_NAME,
  createAuthToken,
  getAuthCookieOptions
} from "./config.js";
import {
  parseLoginInput,
  parseSignupInput,
  toSafeUser
} from "./validation.js";
import createHttpError from "../utils/httpError.js";

const BCRYPT_ROUNDS = 12;

const setAuthCookie = (res, userId) => {
  res.cookie(
    AUTH_COOKIE_NAME,
    createAuthToken(userId),
    getAuthCookieOptions()
  );
};

export const signup = async (req, res) => {
  const input = parseSignupInput(req.body);
  let user;

  try {
    user = await User.create({
      name: input.name,
      email: input.email,
      password: await bcrypt.hash(input.password, BCRYPT_ROUNDS),
      roles: ["participant"]
    });
  } catch (error) {
    if (error.code === 11000) {
      throw createHttpError(409, "An account with this email already exists");
    }
    throw error;
  }

  setAuthCookie(res, user._id);
  return res.status(201).json({
    success: true,
    data: { user: toSafeUser(user) }
  });
};

export const login = async (req, res) => {
  const input = parseLoginInput(req.body);
  const user = await User.findOne({ email: input.email }).select("+password");

  if (!user) {
    await bcrypt.hash(input.password, BCRYPT_ROUNDS);
    throw createHttpError(401, "Invalid email or password");
  }

  const passwordMatches = await bcrypt.compare(input.password, user.password);
  if (!passwordMatches || !user.isActive) {
    throw createHttpError(401, "Invalid email or password");
  }

  setAuthCookie(res, user._id);
  return res.status(200).json({
    success: true,
    data: { user: toSafeUser(user) }
  });
};

export const getCurrentUser = (req, res) =>
  res.status(200).json({
    success: true,
    data: { user: req.user }
  });

export const logout = (req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, getAuthCookieOptions());
  return res.status(200).json({
    success: true,
    data: { message: "Logged out successfully" }
  });
};
