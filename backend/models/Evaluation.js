import mongoose from "mongoose";

const evaluationSchema = new mongoose.Schema(
  {
    submissionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Submission",
      required: true
    },
    judgeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    scores: [
      {
        criterionId: {
          type: mongoose.Schema.Types.ObjectId,
          required: true
        },
        score: {
          type: Number,
          required: true,
          min: 0
        }
      }
    ],
    totalScore: {
      type: Number,
      required: true,
      min: 0
    },
    feedback: {
      type: String,
      maxlength: 2000
    },
    status: {
      type: String,
      enum: ["draft", "submitted"],
      default: "draft"
    },
    evaluatedAt: Date
  },
  { timestamps: true }
);

evaluationSchema.index(
  { submissionId: 1, judgeId: 1 },
  { unique: true }
);

export default mongoose.model(
  "Evaluation",
  evaluationSchema
);