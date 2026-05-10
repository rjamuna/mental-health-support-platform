import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminGetDoctors, adminAddDoctor, adminRemoveDoctor } from "../services/api.js";

const ManageDoctors = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", specialization: "", experience: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadDoctors = () =>
    adminGetDoctors().then(setDoctors).catch(() => setError("Failed to load doctors."));

  useEffect(() => { loadDoctors(); }, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleAdd = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    const { name, email, password, phone, specialization } = form;
    if (!name || !email || !password || !phone || !specialization) {
      setError("All required fields must be filled."); return;
    }
    setLoading(true);
    try {
      await adminAddDoctor(form);
      setSuccess("Doctor added successfully!");
      setForm({ name: "", email: "", password: "", phone: "", specialization: "", experience: "" });
      setShowForm(false);
      loadDoctors();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add doctor.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id, name) => {
    if (!window.confirm(`Remove Dr. ${name}? This will also delete all their session slots.`)) return;
    try {
      await adminRemoveDoctor(id);
      setSuccess(`Dr. ${name} removed.`);
      loadDoctors();
    } catch {
      setError("Failed to remove doctor.");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Manage Doctors</h2>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="btn-primary" onClick={() => { setShowForm((v) => !v); setError(""); setSuccess(""); }}>
            {showForm ? "✕ Cancel" : "+ Add Doctor"}
          </button>
          <button className="btn-secondary" onClick={() => navigate("/admin/dashboard")}>← Back</button>
        </div>
      </div>

      {success && <p className="success">{success}</p>}
      {error && <p className="error">{error}</p>}

      {showForm && (
        <div className="form-card">
          <h3 style={{ margin: "0 0 1rem" }}>Add New Doctor</h3>
          <form className="auth-form" onSubmit={handleAdd}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name <span className="required">*</span></label>
                <input name="name" type="text" placeholder="Dr. Jane Smith" value={form.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Email <span className="required">*</span></label>
                <input name="email" type="email" placeholder="doctor@example.com" value={form.email} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Password <span className="required">*</span></label>
                <input name="password" type="password" placeholder="Temporary password" value={form.password} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Phone <span className="required">*</span></label>
                <input name="phone" type="tel" placeholder="+1 234 567 8900" value={form.phone} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Specialization <span className="required">*</span></label>
                <input name="specialization" type="text" placeholder="e.g. Anxiety & Stress" value={form.specialization} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Experience <span className="optional">(optional)</span></label>
                <input name="experience" type="text" placeholder="e.g. 5 years" value={form.experience} onChange={handleChange} />
              </div>
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Adding..." : "Add Doctor"}
            </button>
          </form>
        </div>
      )}

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: "1.5rem", color: "#9ca3af" }}>
                  No doctors registered yet.
                </td>
              </tr>
            ) : (
              doctors.map((d) => (
                <tr key={d._id}>
                  <td>{d.name}</td>
                  <td>{d.email}</td>
                  <td>{d.specialization}</td>
                  <td>{d.experience || "—"}</td>
                  <td>{d.phone}</td>
                  <td>
                    <button className="btn-sm-danger" onClick={() => handleRemove(d._id, d.name)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageDoctors;
