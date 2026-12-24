// Convierte "HH:MM" o "HH:MM:SS" (24 h) a formato de 12 h: "2:30 PM"
export const formatTime12 = (time) => {
  if (!time) return "";

  const [h, m] = String(time).split(":").map(Number);

  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
