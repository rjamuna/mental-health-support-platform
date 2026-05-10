const AvailableSession = require("../models/AvailableSession");
const User = require("../models/User");

// Doctor creates a slot
exports.createSlot = async (req, res) => {
  try {
    const { doctorId, date, startTime, endTime } = req.body;
    if (!doctorId || !date || !startTime || !endTime) {
      return res.status(400).json({ message: "doctorId, date, startTime, endTime are required." });
    }
    const slot = await AvailableSession.create({
      doctorId, date, startTime, endTime, createdBy: "doctor"
    });
    return res.status(201).json(slot);
  } catch (err) {
    console.error("createSlot error:", err);
    return res.status(500).json({ message: "Failed to create slot." });
  }
};

// Get slots for a specific doctor
exports.getDoctorSlots = async (req, res) => {
  try {
    const slots = await AvailableSession.find({ doctorId: req.params.doctorId })
      .populate("doctorId", "name specialization")
      .sort({ date: 1, startTime: 1 });
    return res.json(slots);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch slots." });
  }
};

// Get all available slots (for patients)
exports.getAllAvailable = async (req, res) => {
  try {
    const slots = await AvailableSession.find({ status: "available" })
      .populate("doctorId", "name specialization")
      .sort({ date: 1, startTime: 1 });
    return res.json(slots);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch available slots." });
  }
};

// Patient books a slot
exports.bookSlot = async (req, res) => {
  try {
    const { slotId, anonymousId } = req.body;
    if (!slotId || !anonymousId) {
      return res.status(400).json({ message: "slotId and anonymousId are required." });
    }

    const slot = await AvailableSession.findById(slotId);
    if (!slot) return res.status(404).json({ message: "Slot not found." });
    if (slot.status !== "available") {
      return res.status(409).json({ message: "Slot is no longer available." });
    }

    const user = await User.findOne({ anonymousId });
    if (!user) return res.status(404).json({ message: "User not found." });

    slot.status = "booked";
    slot.bookedByUserId = user._id;
    await slot.save();

    const populated = await slot.populate("doctorId", "name specialization");
    return res.json(populated);
  } catch (err) {
    console.error("bookSlot error:", err);
    return res.status(500).json({ message: "Failed to book slot." });
  }
};

// Get booked slots for a patient
exports.getPatientBookings = async (req, res) => {
  try {
    const user = await User.findOne({ anonymousId: req.params.anonymousId });
    if (!user) return res.status(404).json({ message: "User not found." });

    const slots = await AvailableSession.find({ bookedByUserId: user._id })
      .populate("doctorId", "name specialization")
      .sort({ date: 1, startTime: 1 });
    return res.json(slots);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch bookings." });
  }
};
