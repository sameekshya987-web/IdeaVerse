import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      select: false
    },
    roles: {
      type: [{
        type: String,
        enum: ["participant", "organizer", "judge"]
      }],
      default: ["participant"]
    },
    college: {
      type: String,
      trim: true
    },
    bio: {
      type: String,
      maxlength: 500
    },
    profileImage: String,
    githubUrl: String,
    linkedinUrl: String,
    skills: [String],
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);