import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getAvailableSlots, bookSlot } from "../services/api.js";

const AvailableSessions = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(null); // slotId being booked
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    getAvailableSlots()
      .then(setSlots)
      .catch(() => setError("Failed to load available sessions."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleBook = async (slot) => {
    setError("");
    setBooking(slot._id);
    try {
      const booked = await bookSlot({ slotId: slot._id, anonymousId: auth.id });
      navigate(`/counselor/chat/${booked._id}`, { state: { session: booked } });
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed. Please try again.");
      setBooking(null);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Available Sessions</h2>
        <button className="btn-secondary" onClick={load}>↻ Refresh</button>
      </div>

      {loading && <p className="muted">Loading available sessions...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && slots.length === 0 && (
        <div className="empty-state">
          <p>🗓️ No available sessions right now.</p>
          <p className="muted">Check back later — doctors add new slots regularly.</p>
        </div>
      )}

      <div className="slots-list">
        {slots.map((s) => (
          <div key={s._id} className="slot-card">
            <div className="slot-info">
              <div className="slot-doctor">{s.doctorId?.name || "Doctor"}</div>
              <div className="slot-spec muted">{s.doctorId?.specialization}</div>
              <div className="slot-date">{s.date}</div>
              <div className="slot-time">{s.startTime} – {s.endTime}</div>
            </div>
            <div className="slot-actions">
              <span className="status-badge" style={{ color: "#6ee7b7" }}>Available</span>
              <button
                className="btn-primary btn-green"
                disabled={booking === s._id}
                onClick={() => handleBook(s)}
              >
                {booking === s._id ? "Booking..." : "Book Now"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AvailableSessions;
