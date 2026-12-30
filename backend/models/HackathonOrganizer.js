import mongoose from "mongoose";

const hackathonOrganizerSchema = new mongoose.Schema(
  {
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
    permissions: {
      type: [{
        type: String,
        enum: [
          "edit_hackathon",
          "manage_registrations",
          "manage_submissions",
          "assign_judges",
          "publish_results"
        ]
      }],
      default: []
    }
  },
  { timestamps: true }
);

hackathonOrganizerSchema.index(
  { hackathonId: 1, userId: 1 },
  { unique: true }
);

export default mongoose.model(
  "HackathonOrganizer",
  hackathonOrganizerSchema
);