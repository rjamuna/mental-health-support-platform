import React from "react";
import { useNavigate } from "react-router-dom";

const CounselorDashboard = () => {
  const navigate = useNavigate();
  const counselorName = localStorage.getItem("counselorName");

  return (
    <div className="page">
      <h2>Counselor Dashboard</h2>
      <p>
        Counselor: <strong>{counselorName || "Not logged in"}</strong>
      </p>
      <div className="button-row">
        <button onClick={() => navigate("/counselor/sessions")}>
          View Sessions
        </button>
        <button
          className="secondary"
          onClick={() => navigate("/counselor/login")}
        >
          Switch Counselor
        </button>
      </div>
    </div>
  );
};

export default CounselorDashboard;

