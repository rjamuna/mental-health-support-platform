import axios from "axios";

const api = axios.create({
  baseURL: "https://mental-health-support-platform-2yvy.onrender.com/api"
});

// Create anonymous user
export const createUser = async () => {
  const response = await api.post("/users");
  return response.data;
};

// Get all counselors
export const getCounselors = async () => {
  const response = await api.get("/counselors");
  return response.data;
};

// Doctor signup
export const doctorSignup = async (payload) => {
  const response = await api.post("/counselors/signup", payload);
  return response.data;
};

// Doctor login
export const doctorLogin = async (payload) => {
  const response = await api.post("/counselors/login", payload);
  return response.data;
};

// ── Available Sessions ──
export const getAvailableSlots = async () => {
  const response = await api.get("/available-sessions");
  return response.data;
};

export const createDoctorSlot = async (payload) => {
  const response = await api.post("/available-sessions", payload);
  return response.data;
};

export const getDoctorSlots = async (doctorId) => {
  const response = await api.get(`/available-sessions/doctor/${doctorId}`);
  return response.data;
};

export const bookSlot = async (payload) => {
  const response = await api.post("/available-sessions/book", payload);
  return response.data;
};

export const getPatientBookings = async (anonymousId) => {
  const response = await api.get(`/available-sessions/patient/${anonymousId}`);
  return response.data;
};

// ── Admin ──
export const adminLogin = async (payload) => {
  const response = await api.post("/admin/login", payload);
  return response.data;
};

export const adminCreateSlot = async (payload) => {
  const response = await api.post("/admin/create-session", payload);
  return response.data;
};

export const adminGetAllSessions = async () => {
  const response = await api.get("/admin/sessions");
  return response.data;
};

export const adminGetDoctors = async () => {
  const response = await api.get("/admin/doctors");
  return response.data;
};

export const adminAddDoctor = async (payload) => {
  const response = await api.post("/admin/doctors", payload);
  return response.data;
};

export const adminRemoveDoctor = async (doctorId) => {
  const response = await api.delete(`/admin/doctors/${doctorId}`);
  return response.data;
};

export const adminCancelSession = async (id) => {
  const response = await api.patch(`/admin/sessions/${id}/cancel`);
  return response.data;
};

// Create a new session
export const createSession = async (payload) => {
  const response = await api.post("/sessions", payload);
  return response.data;
};

// Get sessions for a user
export const getSessions = async (userId) => {
  const response = await api.get(`/sessions/${userId}`);
  return response.data;
};

// Get all sessions (used by counselor flow)
export const getAllSessions = async () => {
  const response = await api.get("/sessions");
  return response.data;
};

// Persist a chat message (optional if using socket storage)
export const sendMessage = async (payload) => {
  const response = await api.post("/chat", payload);
  return response.data;
};

// Get chat history for a session
export const getChatHistory = async (sessionId) => {
  const response = await api.get(`/chat/${sessionId}`);
  return response.data;
};

export default api;
