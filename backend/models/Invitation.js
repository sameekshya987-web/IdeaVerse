import mongoose from "mongoose";

const invitationSchema = new mongoose.Schema(
  {
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true
    },
    invitedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    invitedEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "declined",
        "cancelled",
        "expired"
      ],
      default: "pending"
    },
    expiresAt: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);

invitationSchema.index(
  { teamId: 1, invitedEmail: 1 },
  {
    unique: true,
    partialFilterExpression: { status: "pending" }
  }
);

invitationSchema.index({
  invitedEmail: 1,
  status: 1
});

export default mongoose.model(
  "Invitation",
  invitationSchema
);