import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminGetDoctors, adminCreateSlot } from "../services/api.js";

const AdminCreateSession = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ doctorId: "", date: "", startTime: "", endTime: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    adminGetDoctors().then(setDoctors).catch(() => setError("Failed to load doctors."));
  }, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    const { doctorId, date, startTime, endTime } = form;
    if (!doctorId || !date || !startTime || !endTime) {
      setError("All fields are required."); return;
    }
    setLoading(true);
    try {
      await adminCreateSlot(form);
      setSuccess("Session slot created successfully!");
      setForm({ doctorId: "", date: "", startTime: "", endTime: "" });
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
        <button className="btn-secondary" onClick={() => navigate("/admin/dashboard")}>← Back</button>
      </div>

      <div className="form-card">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Doctor <span className="required">*</span></label>
            <select name="doctorId" value={form.doctorId} onChange={handleChange}>
              <option value="">Select a doctor</option>
              {doctors.map((d) => (
                <option key={d._id} value={d._id}>{d.name} — {d.specialization}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Date <span className="required">*</span></label>
            <input name="date" type="date" value={form.date} onChange={handleChange} />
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

export default AdminCreateSession;
