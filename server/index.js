// File: /server/index.js

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let savedResume = null;

app.get("/api/resume", (req, res) => {
  if (!savedResume) return res.status(404).json({ error: "No resume found" });
  res.status(200).json(savedResume);
});

app.post("/api/resume", (req, res) => {
  const resume = req.body;
  if (!resume || typeof resume !== "object") {
    return res.status(400).json({ error: "Invalid resume data" });
  }

  savedResume = resume;
  console.log("Resume saved.");
  res.status(200).json({ message: "Resume saved successfully" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
