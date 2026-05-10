import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCounselors, createSession } from "../services/api.js";
import { getAnonymousId } from "../utils/helpers.js";
import CounselorCard from "../components/CounselorCard.jsx";

const Counselors = () => {
  const navigate = useNavigate();
  const [counselors, setCounselors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getCounselors();
        setCounselors(data || []);
      } catch (e) {
        setError("Failed to load counselors.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleBook = (counselor) => {
    navigate("/book-session", { state: { counselor } });
  };

  const handleChat = async (counselor) => {
    const anonymousId = getAnonymousId();
    if (!anonymousId) {
      navigate("/login");
      return;
    }
    try {
      // For quick chat, create a session for now with current date/time.
      const now = new Date();
      const payload = {
        userId: anonymousId, // frontend does not know DB ObjectId; this is a simplification
        counselorId: counselor._id,
        date: now.toISOString(),
        time: now.toTimeString().slice(0, 5)
      };
      const session = await createSession(payload);
      navigate(`/chat/${session._id}`, { state: { session, counselor } });
    } catch (e) {
      setError("Unable to start chat session.");
    }
  };

  return (
    <div className="page">
      <h2>Counselors</h2>
      {loading && <p>Loading counselors...</p>}
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {counselors.map((c) => (
          <CounselorCard
            key={c._id}
            counselor={c}
            onBook={handleBook}
            onChat={handleChat}
          />
        ))}
      </div>
    </div>
  );
};

export default Counselors;

