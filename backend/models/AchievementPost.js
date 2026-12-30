import mongoose from "mongoose";

const achievementPostSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    hackathonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hackathon",
      required: true
    },
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true
    },
    caption: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500
    }
  },
  { timestamps: true }
);

achievementPostSchema.index(
  { userId: 1, hackathonId: 1 },
  { unique: true }
);

achievementPostSchema.index({ createdAt: -1 });

export default mongoose.model(
  "AchievementPost",
  achievementPostSchema
);