// Import required modules
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const cors = require("cors");

mongoose.connect("mongodb://localhost:27017/form_submissions");

const submissionSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  gender: String,
  feedback: String,
});

const Submission = mongoose.model("Submission", submissionSchema);

const app = express();
app.set("view engine", "ejs");
// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json()); // To parse JSON request bodies
app.use(cors());

// Serve static files (your HTML form)
app.use(express.static("public")); 
// Make sure your HTML form file is inside a folder named "public"
app.get("/", (req, res) => {
  res.json({ message: "Backend is running!" });
});

// Route to handle form submission (POST request)

app.post("/submit", async (req, res) => {
  const { name, email, age, gender, feedback } = req.body;

  try {
    const newSubmission = new Submission({
      name,
      email,
      age,
      gender,
      feedback,
    });
    await newSubmission.save();
    console.log("Submission saved to database:", newSubmission);
    res.status(200).json({
      message: "Submission successful!",
      data: newSubmission,
    });
  } catch (error) {
    console.error("Error saving submission:", error);
    res.status(500).json({ message: "Error saving submission.", error: error.message });
  }
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
