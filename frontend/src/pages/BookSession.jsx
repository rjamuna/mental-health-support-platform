import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getCounselors, createSession } from "../services/api.js";
import { getAnonymousId, formatDateTime } from "../utils/helpers.js";

const BookSession = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const preselectedCounselor = location.state?.counselor;

  const [counselors, setCounselors] = useState([]);
  const [counselorId, setCounselorId] = useState(
    preselectedCounselor?._id || ""
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getCounselors();
        setCounselors(data || []);
      } catch (e) {
        setError("Failed to load counselors.");
      }
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const anonymousId = localStorage.getItem("anonymousId");
    if (!anonymousId) {
      navigate("/login");
      return;
    }
    if (!counselorId || !date || !time) {
      setError("Please fill all fields.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const payload = {
        userId: localStorage.getItem("anonymousId"),
        counselorId: counselorId,
        date: date,
        time: time
      };
      console.log("Booking session payload:", payload);

      await createSession(payload);
      console.log("Session booked successfully");
      navigate("/sessions");
    } catch (e) {
      console.error("Session booking failed:", e);
      setError(
        e?.response?.data?.message || "Failed to book session. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Book Session</h2>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Counselor
          <select
            value={counselorId}
            onChange={(e) => setCounselorId(e.target.value)}
          >
            <option value="">Select counselor</option>
            {counselors.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name} ({c.specialization})
              </option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label>
          Time
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Session"}
        </button>
      </form>
      {preselectedCounselor && (
        <p className="muted">
          Booking with {preselectedCounselor.name} –{" "}
          {formatDateTime(new Date().toISOString())}
        </p>
      )}
    </div>
  );
};

export default BookSession;

