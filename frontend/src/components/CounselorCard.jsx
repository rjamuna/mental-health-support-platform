import React from "react";

const CounselorCard = ({ counselor, onBook, onChat }) => {
  return (
    <div className="card counselor-card">
      <h3>{counselor.name}</h3>
      <p className="muted">{counselor.specialization}</p>
      <p>Rating: {counselor.rating?.toFixed?.(1) ?? counselor.rating}</p>
      <div className="card-actions">
        <button onClick={() => onBook(counselor)}>Book</button>
        <button className="secondary" onClick={() => onChat(counselor)}>
          Chat
        </button>
      </div>
    </div>
  );
};

export default CounselorCard;

