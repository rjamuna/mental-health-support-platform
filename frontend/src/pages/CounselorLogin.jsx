import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCounselors } from "../services/api.js";

const CounselorLogin = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Please enter counselor name.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const counselors = await getCounselors();
      const counselor = counselors.find(
        (item) => item.name.toLowerCase() === trimmedName.toLowerCase()
      );

      if (!counselor) {
        setError("Counselor not found.");
        return;
      }

      localStorage.setItem("counselorId", counselor._id);
      localStorage.setItem("counselorName", counselor.name);
      navigate("/counselor/dashboard");
    } catch (err) {
      setError("Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Counselor Login</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Counselor Name
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default CounselorLogin;

