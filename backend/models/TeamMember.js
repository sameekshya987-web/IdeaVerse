import mongoose from "mongoose";

const teamMemberSchema = new mongoose.Schema(
  {
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true
    },
    hackathonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hackathon",
      required: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    role: {
      type: String,
      enum: ["leader", "member"],
      default: "member"
    }
  },
  { timestamps: true }
);

teamMemberSchema.index(
  { hackathonId: 1, userId: 1 },
  { unique: true }
);

teamMemberSchema.index(
  { teamId: 1, role: 1 },
  {
    unique: true,
    partialFilterExpression: { role: "leader" }
  }
);

teamMemberSchema.index({ teamId: 1 });

export default mongoose.model(
  "TeamMember",
  teamMemberSchema
);