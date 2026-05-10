import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../services/api.js";
import { setAnonymousId } from "../utils/helpers.js";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    try {
      const user = await createUser();
      if (user?.anonymousId) {
        setAnonymousId(user.anonymousId);
        navigate("/dashboard");
      } else {
        setError("Failed to get anonymous ID.");
      }
    } catch (e) {
      setError("Unable to generate anonymous ID. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Anonymous Login</h2>
      <p className="muted">
        We will generate a random ID for you. No personal information required.
      </p>
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Anonymous ID"}
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default Login;

