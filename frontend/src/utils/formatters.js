export const formatTime = (isoString) => {
  if (!isoString) return "--:--";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export const formatDate = (isoString) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const getDuration = (departureIso, arrivalIso) => {
  const start = new Date(departureIso);
  const end = new Date(arrivalIso);
  const diffMins = Math.round((end - start) / 60000);
  if (Number.isNaN(diffMins) || diffMins <= 0) return "--";
  const hrs = Math.floor(diffMins / 60);
  const mins = diffMins % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
};

export const toBackendLocalDateTime = (value) => {
  if (!value) return "";
  return value.length === 16 ? `${value}:00` : value;
};
