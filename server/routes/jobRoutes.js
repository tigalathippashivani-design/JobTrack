const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Job = require("../models/Job");

// GET all applications
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.error("Get Jobs Error:", error.message);
    res.status(500).json({ message: "Unable to fetch applications." });
  }
});

// ADD application
router.post("/", async (req, res) => {
  try {
    const job = new Job(req.body);
    const savedJob = await job.save();

    res.status(201).json(savedJob);
  } catch (error) {
    console.error("Add Job Error:", error.message);
    res.status(400).json({ message: error.message });
  }
});

// UPDATE application
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid job ID" });
    }

    // Allow only approved fields
    const allowedFields = [
      "companyName",
      "jobRole",
      "location",
      "salary",
      "status"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update."
      });
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedJob) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json(updatedJob);

  } catch (error) {
    console.error("Update Job Error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Unable to update application." });
  }
});

// DELETE application
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid job ID" });
    }

    const deletedJob = await Job.findByIdAndDelete(req.params.id);

    if (!deletedJob) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json({
      message: "Job deleted successfully"
    });

  } catch (error) {
    console.error("Delete Job Error:", error.message);
    res.status(500).json({ message: "Unable to delete application." });
  }
});

module.exports = router;