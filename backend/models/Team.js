import mongoose from "mongoose";

const teamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    hackathonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hackathon",
      required: true
    },
    leaderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    description: {
      type: String,
      maxlength: 500
    },
    status: {
      type: String,
      enum: ["forming", "registered", "withdrawn"],
      default: "forming"
    }
  },
  { timestamps: true }
);

teamSchema.index(
  { hackathonId: 1, name: 1 },
  { unique: true }
);

export default mongoose.model("Team", teamSchema);