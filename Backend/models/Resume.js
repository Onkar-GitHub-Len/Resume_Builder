import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: { type: String, default: "Untitled Resume", required: true },
    public: { type: Boolean, default: false },
    template: { type: String, default: "classic" },
    accent_color: { type: String, default: "#3B82F6" },

    professional_summary: { type: String, default: "" },

    // Skills is an array in your dummy data
    skills: {
      type: [String],
      default: [],
    },

    // personal_info → personalInfo
    personalInfo: {
      image: { type: String, default: "" },
      full_name: { type: String, default: "" },
      profession: { type: String, default: "" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      location: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      website: { type: String, default: "" },
    },

    // Experience is an array of objects (NOT nested arrays)
    experience: [
      {
        company: { type: String },
        position: { type: String },
        start_date: { type: String },
        end_date: { type: String },
        description: { type: String },
        is_current: { type: Boolean },
      },
    ],

    // Education array matches dummy data exactly
    education: [
      {
        institution: { type: String },
        degree: { type: String },
        field: { type: String },
        graduation_date: { type: String },
        gpa: { type: String },
      },
    ],

    // NEW: projects (exists in dummy data)
    projects: [
      {
        name: { type: String },
        type: { type: String },
        description: { type: String },
      },
    ],
  },
  { timestamps: true, minimize: false }
);

export default mongoose.model("Resume", ResumeSchema);
