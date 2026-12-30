import mongoose from "mongoose";

const roundSchema = new mongoose.Schema(
  {
    hackathonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hackathon",
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: String,
    roundNumber: {
      type: Number,
      required: true,
      min: 1
    },
    submissionStart: {
      type: Date,
      required: true
    },
    submissionDeadline: {
      type: Date,
      required: true
    },
    criteria: [
      {
        name: {
          type: String,
          required: true
        },
        maxScore: {
          type: Number,
          required: true,
          min: 1
        }
      }
    ],
    status: {
      type: String,
      enum: ["upcoming", "active", "closed"],
      default: "upcoming"
    }
  },
  { timestamps: true }
);

roundSchema.index(
  { hackathonId: 1, roundNumber: 1 },
  { unique: true }
);

export default mongoose.model("Round", roundSchema);