import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { createDoctorSlot } from "../services/api.js";

const DoctorCreateSession = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const [form, setForm] = useState({ date: "", startTime: "", endTime: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    const { date, startTime, endTime } = form;
    if (!date || !startTime || !endTime) {
      setError("All fields are required."); return;
    }
    if (startTime >= endTime) {
      setError("End time must be after start time."); return;
    }
    setLoading(true);
    try {
      await createDoctorSlot({ doctorId: auth.id, date, startTime, endTime });
      setSuccess("Session slot created! Patients can now book it.");
      setForm({ date: "", startTime: "", endTime: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create slot.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Create Session Slot</h2>
        <button className="btn-secondary" onClick={() => navigate("/doctor/dashboard")}>← Back</button>
      </div>

      <div className="form-card">
        <p className="muted" style={{ marginTop: 0 }}>
          Create an available time slot. Patients will be able to book it from the sessions page.
        </p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Date <span className="required">*</span></label>
            <input name="date" type="date" value={form.date} onChange={handleChange}
              min={new Date().toISOString().split("T")[0]} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Start Time <span className="required">*</span></label>
              <input name="startTime" type="time" value={form.startTime} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>End Time <span className="required">*</span></label>
              <input name="endTime" type="time" value={form.endTime} onChange={handleChange} />
            </div>
          </div>
          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}
          <button type="submit" className="btn-primary btn-full" disabled={loading}>
            {loading ? "Creating..." : "Create Slot"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DoctorCreateSession;
