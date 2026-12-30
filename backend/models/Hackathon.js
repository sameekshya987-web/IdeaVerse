import mongoose from "mongoose";

const hackathonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    bannerUrl: String,
    category: {
      type: String,
      required: true
    },
    tags: [String],
    mode: {
      type: String,
      enum: ["online", "offline", "hybrid"],
      required: true
    },
    venue: String,
    organizerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    registrationStart: {
      type: Date,
      required: true
    },
    registrationDeadline: {
      type: Date,
      required: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    minTeamSize: {
      type: Number,
      default: 1,
      min: 1
    },
    maxTeamSize: {
      type: Number,
      default: 4,
      min: 1
    },
    eligibility: String,
    rules: [String],
    prizes: [
      {
        position: String,
        reward: String
      }
    ],
    status: {
      type: String,
      enum: [
        "draft",
        "published",
        "ongoing",
        "completed",
        "cancelled"
      ],
      default: "draft"
    },
    resultsPublished: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

hackathonSchema.index({ status: 1, category: 1 });
hackathonSchema.index({ organizerId: 1 });

export default mongoose.model(
  "Hackathon",
  hackathonSchema
);