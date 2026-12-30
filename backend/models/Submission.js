import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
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
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    description: {
      type: String,
      required: true,
      maxlength: 5000
    },
    githubUrl: String,
    demoUrl: String,
    presentationUrl: String,
    status: {
      type: String,
      enum: ["draft", "submitted"],
      default: "draft"
    },
    submittedAt: Date
  },
  { timestamps: true }
);

submissionSchema.index(
  { roundId: 1, teamId: 1 },
  { unique: true }
);

submissionSchema.index({ hackathonId: 1 });

export default mongoose.model(
  "Submission",
  submissionSchema
);