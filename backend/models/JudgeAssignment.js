import mongoose from "mongoose";

const judgeAssignmentSchema = new mongoose.Schema(
  {
    hackathonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hackathon",
      required: true
    },
    roundId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Round",
      required: true
    },
    judgeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

judgeAssignmentSchema.index(
  { roundId: 1, judgeId: 1 },
  { unique: true }
);

judgeAssignmentSchema.index({ judgeId: 1 });

export default mongoose.model(
  "JudgeAssignment",
  judgeAssignmentSchema
);