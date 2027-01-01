import assert from "node:assert/strict";
import bcrypt from "bcrypt";
import { createServer } from "node:http";
import mongoose from "mongoose";
import test from "node:test";
import app from "../app.js";
import { login, signup } from "./controller.js";
import User from "../models/User.js";
import {
  AUTH_COOKIE_NAME,
  createAuthToken,
  getAuthCookieOptions,
  validateAuthConfig,
  verifyAuthToken
} from "./config.js";
import {
  normalizeEmail,
  parseLoginInput,
  parseSignupInput,
  toSafeUser
} from "./validation.js";

const createResponse = () => ({
  statusCode: 200,
  body: undefined,
  cookieValue: undefined,
  cookieOptions: undefined,
  status(statusCode) {
    this.statusCode = statusCode;
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  },
  cookie(name, value, options) {
    this.cookieName = name;
    this.cookieValue = value;
    this.cookieOptions = options;
    return this;
  }
});

test("signup accepts only the intended participant account fields", () => {
  const parsed = parseSignupInput({
    name: "  Alex Example  ",
    email: "  ALEX@EXAMPLE.COM ",
    password: "correct-horse",
    roles: ["organizer", "judge"],
    isActive: false
  });

  assert.deepEqual(parsed, {
    name: "Alex Example",
    email: "alex@example.com",
    password: "correct-horse"
  });
});

test("signup rejects invalid email, short passwords, and bcrypt-overlong passwords", () => {
  assert.throws(
    () => normalizeEmail("not-an-email"),
    { statusCode: 400 }
  );
  assert.throws(
    () => parseSignupInput({
      name: "Alex",
      email: "alex@example.com",
      password: "short"
    }),
    { statusCode: 400 }
  );
  assert.throws(
    () => parseSignupInput({
      name: "Alex",
      email: "alex@example.com",
      password: "x".repeat(73)
    }),
    { statusCode: 400 }
  );
});

test("login accepts previously valid short passwords and normalizes email", () => {
  assert.deepEqual(parseLoginInput({
    email: " USER@EXAMPLE.COM ",
    password: "oldpass"
  }), {
    email: "user@example.com",
    password: "oldpass"
  });
});

test("safe user serialization never includes password or activation internals", () => {
  const safeUser = toSafeUser({
    _id: "user-id",
    name: "Alex",
    email: "alex@example.com",
    password: "stored-hash",
    roles: ["participant"],
    isActive: true,
    skills: ["React"]
  });

  assert.equal(safeUser.id, "user-id");
  assert.deepEqual(safeUser.roles, ["participant"]);
  assert.deepEqual(safeUser.skills, ["React"]);
  assert.equal("password" in safeUser, false);
  assert.equal("isActive" in safeUser, false);
});

test("signup hashes the password, forces participant role, and sets the session cookie", async (t) => {
  const originalCreate = User.create;
  const originalSecret = process.env.JWT_SECRET;
  t.after(() => {
    User.create = originalCreate;
    if (originalSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = originalSecret;
    }
  });

  process.env.JWT_SECRET = "test-only-secret-that-is-at-least-32-chars";
  let createdUser;
  User.create = async (input) => {
    createdUser = input;
    return {
      ...input,
      _id: new mongoose.Types.ObjectId(),
      skills: []
    };
  };

  const res = createResponse();
  await signup({
    body: {
      name: "Alex",
      email: "ALEX@example.com",
      password: "a secure password",
      roles: ["organizer"],
      isActive: false
    }
  }, res);

  assert.equal(createdUser.email, "alex@example.com");
  assert.deepEqual(createdUser.roles, ["participant"]);
  assert.notEqual(createdUser.password, "a secure password");
  assert.equal(await bcrypt.compare("a secure password", createdUser.password), true);
  assert.equal(res.statusCode, 201);
  assert.equal(res.body.data.user.password, undefined);
  assert.equal(res.cookieName, AUTH_COOKIE_NAME);
  assert.equal(res.cookieOptions.httpOnly, true);
});

test("login compares the stored hash and establishes a session only for active users", async (t) => {
  const originalFindOne = User.findOne;
  const originalSecret = process.env.JWT_SECRET;
  t.after(() => {
    User.findOne = originalFindOne;
    if (originalSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = originalSecret;
    }
  });

  process.env.JWT_SECRET = "test-only-secret-that-is-at-least-32-chars";
  const user = {
    _id: new mongoose.Types.ObjectId(),
    name: "Alex",
    email: "alex@example.com",
    password: await bcrypt.hash("correct-password", 12),
    roles: ["participant"],
    isActive: true,
    skills: []
  };
  let selectedFields;
  User.findOne = (query) => ({
    select: async (fields) => {
      assert.deepEqual(query, { email: "alex@example.com" });
      selectedFields = fields;
      return user;
    }
  });

  const res = createResponse();
  await login({
    body: { email: "ALEX@example.com", password: "correct-password" }
  }, res);

  assert.equal(selectedFields, "+password");
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.data.user.password, undefined);
  assert.ok(res.cookieValue);

  User.findOne = () => ({
    select: async () => ({ ...user, isActive: false })
  });
  await assert.rejects(
    () => login({
      body: { email: "alex@example.com", password: "correct-password" }
    }, createResponse()),
    { statusCode: 401 }
  );
});

test("JWTs contain only the user subject and have a fixed expiry", (t) => {
  const originalSecret = process.env.JWT_SECRET;
  t.after(() => {
    if (originalSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = originalSecret;
    }
  });

  process.env.JWT_SECRET = "test-only-secret-that-is-at-least-32-chars";
  const token = createAuthToken("user-id");
  const payload = verifyAuthToken(token);

  assert.equal(payload.sub, "user-id");
  assert.equal(typeof payload.exp, "number");
  assert.deepEqual(Object.keys(payload).sort(), ["exp", "iat", "sub"]);
});

test("startup rejects missing or weak JWT secrets", (t) => {
  const originalSecret = process.env.JWT_SECRET;
  t.after(() => {
    if (originalSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = originalSecret;
    }
  });

  process.env.JWT_SECRET = "too-short";
  assert.throws(validateAuthConfig, /JWT_SECRET must be configured/);

  process.env.JWT_SECRET = "test-only-secret-that-is-at-least-32-chars";
  assert.doesNotThrow(validateAuthConfig);
});

test("auth cookie is HttpOnly, SameSite strict, and secure in production", (t) => {
  const originalEnvironment = process.env.NODE_ENV;
  t.after(() => {
    if (originalEnvironment === undefined) {
      delete process.env.NODE_ENV;
    } else {
      process.env.NODE_ENV = originalEnvironment;
    }
  });

  process.env.NODE_ENV = "production";
  const options = getAuthCookieOptions();

  assert.equal(AUTH_COOKIE_NAME, "ideaverse_token");
  assert.equal(options.httpOnly, true);
  assert.equal(options.secure, true);
  assert.equal(options.sameSite, "strict");
  assert.equal(options.path, "/api");
});

test("auth routes return JSON validation and authentication errors", async (t) => {
  const server = createServer(app);
  server.listen(0, "127.0.0.1");
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });

  t.after(() => new Promise((resolve) => {
    server.closeAllConnections();
    server.close(resolve);
  }));

  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const baseUrl = `http://127.0.0.1:${address.port}`;

  const healthResponse = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthResponse.status, 200);
  assert.deepEqual(await healthResponse.json(), {
    success: true,
    message: "IdeaVerse API is working"
  });

  const signupResponse = await fetch(`${baseUrl}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "not-an-email" })
  });
  assert.equal(signupResponse.status, 400);
  assert.equal((await signupResponse.json()).success, false);

  const currentUserResponse = await fetch(`${baseUrl}/api/auth/me`);
  assert.equal(currentUserResponse.status, 401);
  assert.equal((await currentUserResponse.json()).success, false);

  const invalidCookieResponse = await fetch(`${baseUrl}/api/auth/me`, {
    headers: { Cookie: `${AUTH_COOKIE_NAME}=not-a-jwt` }
  });
  assert.equal(invalidCookieResponse.status, 401);

  const logoutResponse = await fetch(`${baseUrl}/api/auth/logout`, {
    method: "POST"
  });
  assert.equal(logoutResponse.status, 200);
  assert.match(logoutResponse.headers.get("set-cookie") || "", /ideaverse_token=.*Expires=/);

  const blockedOriginResponse = await fetch(`${baseUrl}/api/auth/logout`, {
    method: "POST",
    headers: { Origin: "https://untrusted.example" }
  });
  assert.equal(blockedOriginResponse.status, 403);
});
