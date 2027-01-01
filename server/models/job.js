
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must contain at least 2 characters"]
    },

    jobRole: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      minlength: [2, "Job role must contain at least 2 characters"]
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      minlength: [2, "Location must contain at least 2 characters"]
    },

    salary: {
      type: String,
      default: "",
      trim: true
    },

    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied"
    },

    appliedDate: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Prevent whitespace-only values
jobSchema.path("companyName").validate(
  value => value.trim().length >= 2,
  "Company name must contain at least 2 characters"
);

jobSchema.path("jobRole").validate(
  value => value.trim().length >= 2,
  "Job role must contain at least 2 characters"
);

jobSchema.path("location").validate(
  value => value.trim().length >= 2,
  "Location must contain at least 2 characters"
);

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;