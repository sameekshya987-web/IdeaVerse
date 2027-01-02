import "../config/loadEnv.js";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import User from "../models/User.js";
import { validateAuthConfig } from "../auth/config.js";

const email = `test-${randomUUID()}@example.invalid`;

try {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing");
  }

  validateAuthConfig();
  await mongoose.connect(process.env.MONGODB_URI);

  if (mongoose.connection.name !== "ideaverse") {
    throw new Error("Database smoke test must run against the ideaverse database");
  }

  console.log("Database connected successfully");

  const password = await bcrypt.hash(randomUUID(), 12);

  const user = await User.create({
    name: "Test User",
    email,
    password
  });

  console.log("PASS: User created");

  const found = await User.findById(user._id);

  assert.ok(found);
  console.log("PASS: User retrieved");

  assert.deepEqual([...found.roles], ["participant"]);
  console.log("PASS: Default role verified");

  assert.equal(found.password, undefined);
  console.log("PASS: Password hidden");

  await assert.rejects(
    () => User.create({
      name: "Duplicate User",
      email,
      password
    }),
    (error) => error.code === 11000
  );

  console.log("PASS: Duplicate email prevented");
  console.log("All database smoke tests passed!");

} catch (error) {
  console.error("Test failed:", error.message);
  process.exitCode = 1;

} finally {
  try {
    if (mongoose.connection.readyState === 1) {
      await User.deleteMany({ email });
      console.log("Temporary test data removed");
    }
  } finally {
    await mongoose.disconnect();
  }
}