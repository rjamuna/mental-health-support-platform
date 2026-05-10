const bcrypt = require("bcryptjs");
const Counselor = require("../models/Counselor");

exports.signupCounselor = async (req, res) => {
  try {
    const { name, email, password, phone, specialization, experience } = req.body;
    if (!name || !email || !password || !phone || !specialization) {
      return res.status(400).json({ message: "All required fields must be filled." });
    }

    const existing = await Counselor.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const hashed = await bcrypt.hash(password, 10);
    const counselor = await Counselor.create({
      name, email, password: hashed, phone, specialization,
      experience: experience || ""
    });

    return res.status(201).json({
      doctorId: counselor._id,
      doctorName: counselor.name,
      specialization: counselor.specialization
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Signup failed." });
  }
};

exports.loginCounselor = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const counselor = await Counselor.findOne({ email });
    if (!counselor) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Support legacy accounts that have no hashed password yet
    let valid = false;
    if (counselor.password.startsWith("$2")) {
      valid = await bcrypt.compare(password, counselor.password);
    }

    if (!valid) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    return res.json({
      doctorId: counselor._id,
      doctorName: counselor.name,
      specialization: counselor.specialization
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Login failed." });
  }
};

exports.getCounselors = async (req, res) => {
  try {
    const counselors = await Counselor.find({}, "-password");
    return res.json(counselors);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch counselors." });
  }
};

// Keep seed for dev convenience
exports.seedSampleCounselors = async (req, res) => {
  try {
    const existing = await Counselor.countDocuments();
    if (existing > 0) return res.json({ message: "Counselors already exist." });

    const hashed = await bcrypt.hash("password123", 10);
    const samples = [
      { name: "Dr. Emily Carter", email: "emily@example.com", password: hashed, phone: "1234567890", specialization: "Anxiety & Stress", experience: "8 years" },
      { name: "Dr. James Patel", email: "james@example.com", password: hashed, phone: "0987654321", specialization: "Depression & Mood Disorders", experience: "6 years" },
      { name: "Dr. Sofia Hernandez", email: "sofia@example.com", password: hashed, phone: "1122334455", specialization: "Trauma & PTSD", experience: "10 years" }
    ];

    const created = await Counselor.insertMany(samples);
    return res.status(201).json(created.map(c => ({ ...c.toObject(), password: undefined })));
  } catch (error) {
    return res.status(500).json({ message: "Failed to seed counselors." });
  }
};
