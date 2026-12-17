const parseMinutesFromTimeString = (value) => {
  if (!value || typeof value !== "string") return null;
  const trimmed = value.trim();

  // Handle "07:30 AM" / "11:00 PM" / "08:30"
  const match = trimmed.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
  if (match) {
    let hours = Number(match[1]);
    const minutes = Number(match[2]);
    const meridiem = match[3]?.toUpperCase();
    if (meridiem === "PM" && hours < 12) hours += 12;
    if (meridiem === "AM" && hours === 12) hours = 0;
    return hours * 60 + minutes;
  }

  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.getHours() * 60 + parsed.getMinutes();
  }
  return null;
};

export const formatTime = (value) => {
  if (!value) return "--:--";
  if (typeof value === "string" && /^\d{1,2}:\d{2}\s*(AM|PM)$/i.test(value.trim())) {
    return value.trim().toUpperCase();
  }
  if (typeof value === "string" && /^\d{1,2}:\d{2}$/.test(value.trim())) {
    const [h, m] = value.trim().split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export const formatDate = (value) => {
  if (!value) return "";
  if (typeof value === "string" && /^\d{1,2}:\d{2}(\s*(AM|PM))?$/i.test(value.trim())) {
    return "Daily Departure";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const getDuration = (departureStr, arrivalStr) => {
  if (!departureStr || !arrivalStr) return "Express";
  const startDate = new Date(departureStr);
  const endDate = new Date(arrivalStr);
  if (!Number.isNaN(startDate.getTime()) && !Number.isNaN(endDate.getTime())) {
    const diffMins = Math.round((endDate - startDate) / 60000);
    if (diffMins > 0) {
      const hrs = Math.floor(diffMins / 60);
      const mins = diffMins % 60;
      return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
    }
  }

  const startMins = parseMinutesFromTimeString(departureStr);
  const endMins = parseMinutesFromTimeString(arrivalStr);
  if (startMins === null || endMins === null) return "Express";
  let diff = endMins - startMins;
  if (diff <= 0) diff += 24 * 60;
  const hrs = Math.floor(diff / 60);
  const mins = diff % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
};

export const toBackendLocalDateTime = (value) => {
  if (!value) return "";
  return value.length === 16 ? `${value}:00` : value;
};

export const normalizeBooking = (raw) => {
  if (!raw) return null;
  const bookingId = raw.bookingId ?? raw.id;
  const passenger = raw.passenger || {};
  const bus = raw.bus || {};
  const route = bus.route || {};

  return {
    bookingId,
    confirmationId:
      raw.confirmationId || `SB-${String(bookingId || 0).padStart(5, "0")}`,
    passengerId: raw.passengerId ?? passenger.id ?? null,
    passengerName: raw.passengerName ?? passenger.name ?? "Passenger",
    passengerEmail: raw.passengerEmail ?? passenger.email ?? "",
    passengerPhone: raw.passengerPhone ?? passenger.phone ?? "",
    busId: raw.busId ?? bus.id ?? null,
    busNumber: raw.busNumber ?? bus.busNumber ?? "",
    busName: raw.busName ?? bus.busName ?? "Coach",
    routeId: raw.routeId ?? route.id ?? null,
    source: raw.source ?? route.source ?? "",
    destination: raw.destination ?? route.destination ?? "",
    departureTime: raw.departureTime ?? bus.departureTime ?? "",
    seatNumber: raw.seatNumber ?? null,
    seatsBooked: raw.seatsBooked ?? 1,
    fare: raw.fare ?? raw.totalFare ?? route.fare ?? 0,
    totalFare: raw.totalFare ?? raw.fare ?? 0,
    availableSeats: raw.availableSeats ?? bus.availableSeats ?? null,
    bookingTime: raw.bookingTime ?? "",
    journeyDate: raw.journeyDate ?? (raw.bookingTime ? formatDate(raw.bookingTime) : "Scheduled"),
    status: raw.status || "CONFIRMED",
  };
};
