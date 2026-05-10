export const getAnonymousId = () => {
  return localStorage.getItem("anonymousId");
};

export const setAnonymousId = (id) => {
  localStorage.setItem("anonymousId", id);
};

export const formatDateTime = (dateString, timeString) => {
  try {
    const date = new Date(dateString);
    const datePart = date.toLocaleDateString();
    return timeString ? `${datePart} • ${timeString}` : datePart;
  } catch {
    return `${dateString} ${timeString || ""}`.trim();
  }
};

export const scrollToBottom = (element) => {
  if (element) {
    element.scrollTop = element.scrollHeight;
  }
};

