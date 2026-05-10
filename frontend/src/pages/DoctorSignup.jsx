import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { doctorSignup } from "../services/api.js";

const DoctorSignup = () => {
  const navigate = useNavigate();
  const { loginDoctor } = useAuth();
  const [form, setForm] = useState({
    name: "", email: "", password: "", phone: "", specialization: "", experience: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { name, email, password, phone, specialization } = form;
    if (!name || !email || !password || !phone || !specialization) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      const data = await doctorSignup(form);
      loginDoctor(data.doctorId, data.doctorName);
      navigate("/doctor/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-fullscreen">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-icon">🩺</span>
          <h2>Create Counselor Account</h2>
          <p className="muted">Join the platform to support patients</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name <span className="required">*</span></label>
            <input name="name" type="text" placeholder="Dr. Jane Smith"
              value={form.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Email <span className="required">*</span></label>
            <input name="email" type="email" placeholder="doctor@example.com"
              value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Password <span className="required">*</span></label>
            <input name="password" type="password" placeholder="Create a strong password"
              value={form.password} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Phone Number <span className="required">*</span></label>
            <input name="phone" type="tel" placeholder="+1 234 567 8900"
              value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Specialization <span className="required">*</span></label>
            <input name="specialization" type="text" placeholder="e.g. Anxiety & Stress"
              value={form.specialization} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Experience <span className="optional">(optional)</span></label>
            <input name="experience" type="text" placeholder="e.g. 5 years"
              value={form.experience} onChange={handleChange} />
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="btn-primary btn-full" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/doctor/login" className="auth-link">Login here</Link>
        </p>
        <p className="auth-footer">
          <Link to="/" className="auth-link">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
};

export default DoctorSignup;
