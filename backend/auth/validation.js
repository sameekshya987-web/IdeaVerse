import createHttpError from "../utils/httpError.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PASSWORD_BYTES = 72;

const requireObjectBody = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw createHttpError(400, "A JSON object is required");
  }
};

export const normalizeEmail = (email) => {
  if (typeof email !== "string") {
    throw createHttpError(400, "A valid email address is required");
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (
    normalizedEmail.length > 254 ||
    !EMAIL_PATTERN.test(normalizedEmail)
  ) {
    throw createHttpError(400, "A valid email address is required");
  }

  return normalizedEmail;
};

const validatePassword = (password, { enforceMinimum }) => {
  if (typeof password !== "string") {
    throw createHttpError(400, "A password is required");
  }

  if (enforceMinimum && password.length < 8) {
    throw createHttpError(400, "Password must be at least 8 characters");
  }

  if (password.length === 0) {
    throw createHttpError(400, "A password is required");
  }

  if (Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES) {
    throw createHttpError(400, "Password must be no more than 72 bytes");
  }

  return password;
};

export const parseSignupInput = (body) => {
  requireObjectBody(body);

  if (typeof body.name !== "string" || !body.name.trim()) {
    throw createHttpError(400, "Name is required");
  }

  const name = body.name.trim();
  if (name.length > 100) {
    throw createHttpError(400, "Name must be no more than 100 characters");
  }

  return {
    name,
    email: normalizeEmail(body.email),
    password: validatePassword(body.password, { enforceMinimum: true })
  };
};

export const parseLoginInput = (body) => {
  requireObjectBody(body);

  return {
    email: normalizeEmail(body.email),
    password: validatePassword(body.password, { enforceMinimum: false })
  };
};

export const toSafeUser = (user) => ({
  id: String(user._id ?? user.id),
  name: user.name,
  email: user.email,
  roles: [...(user.roles || [])],
  college: user.college,
  bio: user.bio,
  profileImage: user.profileImage,
  githubUrl: user.githubUrl,
  linkedinUrl: user.linkedinUrl,
  skills: [...(user.skills || [])],
  createdAt: user.createdAt,
  updatedAt: user.updatedAt
});
