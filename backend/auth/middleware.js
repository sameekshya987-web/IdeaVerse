import mongoose from "mongoose";
import User from "../models/User.js";
import { AUTH_COOKIE_NAME, verifyAuthToken } from "./config.js";
import { toSafeUser } from "./validation.js";

const unauthorized = (res, message = "Authentication required") =>
  res.status(401).json({ success: false, message });

const authenticate = async (req, res, next) => {
  const token = req.cookies?.[AUTH_COOKIE_NAME];
  if (!token) {
    return unauthorized(res);
  }

  let payload;
  try {
    payload = verifyAuthToken(token);
  } catch (error) {
    if (
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError" ||
      error.name === "NotBeforeError"
    ) {
      return unauthorized(res, "Invalid or expired authentication");
    }

    return next(error);
  }

  if (
    !payload ||
    typeof payload !== "object" ||
    typeof payload.sub !== "string" ||
    !mongoose.isValidObjectId(payload.sub)
  ) {
    return unauthorized(res, "Invalid or expired authentication");
  }

  const user = await User.findById(payload.sub);
  if (!user || !user.isActive) {
    return unauthorized(res, "Invalid or expired authentication");
  }

  req.user = toSafeUser(user);
  return next();
};

export default authenticate;
