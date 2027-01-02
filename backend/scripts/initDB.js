import "../config/loadEnv.js";
import mongoose from "mongoose";
import AchievementPost from "../models/AchievementPost.js";
import User from "../models/User.js";
import Hackathon from "../models/Hackathon.js";
import HackathonOrganizer from "../models/HackathonOrganizer.js";
import Round from "../models/Round.js";
import Team from "../models/Team.js";
import TeamMember from "../models/TeamMember.js";
import Invitation from "../models/Invitation.js";
import Registration from "../models/Registration.js";
import Submission from "../models/Submission.js";
import JudgeAssignment from "../models/JudgeAssignment.js";
import Evaluation from "../models/Evaluation.js";

const models = [
  User,
  Hackathon,
  HackathonOrganizer,
  Round,
  Team,
  TeamMember,
  Invitation,
  Registration,
  Submission,
  JudgeAssignment,
  Evaluation,
  AchievementPost
];

const initializeDatabase = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing");
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      autoCreate: false,
      autoIndex: false
    });

    if (mongoose.connection.name !== "ideaverse") {
      throw new Error("Incorrect database selected");
    }

    console.log("MongoDB connected successfully");

  for (const model of models) {
  try {
    await model.createCollection();
  } catch (error) {
    if (error.code !== 48) throw error;
  }

  await model.createIndexes();

  console.log(`Ready: ${model.collection.name}`);
}
console.log(
  `All ${models.length} collections initialized successfully!`
);

  } catch (error) {
    console.error("Database setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

initializeDatabase();