const AvailableSession = require("../models/AvailableSession");
const Counselor = require("../models/Counselor");
const bcrypt = require("bcryptjs");

const ADMIN_EMAIL = "mentalhealthadmin@gmail.com";
const ADMIN_PASSWORD = "MHadmin123";

exports.adminLogin = async (req, res) => {
  const { email, password } = req.body;
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({ adminId: "admin_001", adminName: "Admin" });
  }
  return res.status(401).json({ message: "Invalid admin credentials." });
};

// Admin creates a slot for any doctor
exports.adminCreateSlot = async (req, res) => {
  try {
    const { doctorId, date, startTime, endTime } = req.body;
    if (!doctorId || !date || !startTime || !endTime) {
      return res.status(400).json({ message: "doctorId, date, startTime, endTime are required." });
    }
    const doctor = await Counselor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found." });

    const slot = await AvailableSession.create({
      doctorId, date, startTime, endTime, createdBy: "admin"
    });
    const populated = await slot.populate("doctorId", "name specialization");
    return res.status(201).json(populated);
  } catch (err) {
    console.error("adminCreateSlot error:", err);
    return res.status(500).json({ message: "Failed to create slot." });
  }
};

// Admin gets all sessions (all statuses)
exports.adminGetAllSessions = async (req, res) => {
  try {
    const sessions = await AvailableSession.find()
      .populate("doctorId", "name specialization")
      .populate("bookedByUserId", "anonymousId")
      .sort({ date: 1, startTime: 1 });
    return res.json(sessions);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch sessions." });
  }
};

// Admin gets all doctors
exports.adminGetDoctors = async (req, res) => {
  try {
    const doctors = await Counselor.find({}, "-password");
    return res.json(doctors);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch doctors." });
  }
};

// Admin adds a doctor (with hashed password)
exports.adminAddDoctor = async (req, res) => {
  try {
    const { name, email, password, phone, specialization, experience } = req.body;
    if (!name || !email || !password || !phone || !specialization) {
      return res.status(400).json({ message: "All required fields must be filled." });
    }
    const existing = await Counselor.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already registered." });

    const hashed = await bcrypt.hash(password, 10);
    const doctor = await Counselor.create({
      name, email, password: hashed, phone, specialization, experience: experience || ""
    });
    return res.status(201).json({ _id: doctor._id, name: doctor.name, email: doctor.email, specialization: doctor.specialization });
  } catch (err) {
    console.error("adminAddDoctor error:", err);
    return res.status(500).json({ message: "Failed to add doctor." });
  }
};

// Admin removes a doctor
exports.adminRemoveDoctor = async (req, res) => {
  try {
    const doctor = await Counselor.findByIdAndDelete(req.params.doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found." });
    // Also remove their slots
    await AvailableSession.deleteMany({ doctorId: req.params.doctorId });
    return res.json({ message: "Doctor removed successfully." });
  } catch (err) {
    console.error("adminRemoveDoctor error:", err);
    return res.status(500).json({ message: "Failed to remove doctor." });
  }
};

// Admin cancels a session
exports.adminCancelSession = async (req, res) => {
  try {
    const slot = await AvailableSession.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );
    if (!slot) return res.status(404).json({ message: "Session not found." });
    return res.json(slot);
  } catch (err) {
    return res.status(500).json({ message: "Failed to cancel session." });
  }
};
