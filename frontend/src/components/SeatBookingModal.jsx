import { useState, useMemo, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { X, AlertCircle, Check, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import {
  createBookingThunk,
  clearBookingFeedback,
} from "../store/slices/bookingSlice";
import { fetchBookedSeatsThunk } from "../store/slices/busSlice";
import Button from "./ui/Button";
import Badge from "./ui/Badge";

const getSeatPosition = (seatNum) => {
  const mod = seatNum % 4;
  return mod === 1 || mod === 0 ? "Window" : "Aisle";
};

export default function SeatBookingModal({ bus, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentPassenger } = useSelector((state) => state.passenger);
  const { bookLoading, error } = useSelector((state) => state.booking);
  const { bookedSeatsByBusId } = useSelector((state) => state.bus);

  const [selectedSeat, setSelectedSeat] = useState(null);
  const [hoveredSeat, setHoveredSeat] = useState(null);

  useEffect(() => {
    dispatch(clearBookingFeedback());
    dispatch(fetchBookedSeatsThunk(bus.busId));
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      dispatch(clearBookingFeedback());
    };
  }, [dispatch, bus.busId, onClose]);

  const knownBookedSeats = useMemo(() => {
    const list = bookedSeatsByBusId[bus.busId] || [];
    return new Set(list.map(Number));
  }, [bookedSeatsByBusId, bus.busId]);

  const totalSeats = bus.totalSeats || 40;
  const seats = useMemo(
    () => Array.from({ length: totalSeats }, (_, i) => i + 1),
    [totalSeats]
  );

  const pickNextSeat = (preferredPosition) => {
    const match = seats.find(
      (num) =>
        !knownBookedSeats.has(num) &&
        getSeatPosition(num) === preferredPosition
    );
    if (match) {
      setSelectedSeat(match);
    } else {
      toast.error(`No ${preferredPosition.toLowerCase()} seats available.`);
    }
  };

  const handleConfirmBooking = async () => {
    if (!currentPassenger) {
      toast.error("Please sign in as a passenger first.");
      onClose();
      navigate("/login");
      return;
    }

    if (!selectedSeat) {
      toast.error("Please pick a seat number.");
      return;
    }

    const result = await dispatch(
      createBookingThunk({
        passengerId: currentPassenger.passengerId,
        busId: bus.busId,
        seatsBooked: 1,
        seatNumber: selectedSeat,
      })
    );

    if (createBookingThunk.fulfilled.match(result)) {
      toast.success("Seat booked! Boarding reference issued.");
      onClose();
    } else {
      toast.error(result.payload?.message || "Failed to book seat.");
    }
  };

  const activePreviewSeat = hoveredSeat || selectedSeat;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D1C19]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="seat-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-panel-in bg-white rounded-lg border border-[#D4CFC3] max-w-lg w-full shadow-[0_20px_48px_rgba(29,28,25,0.2)] overflow-hidden">
        <div className="px-5 py-4 bg-[#FAF8F3] border-b border-[#E3DFD5] flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3
                id="seat-modal-title"
                className="font-semibold text-base text-[#1D1C19]"
              >
                {bus.busName}
              </h3>
              <Badge tone={bus.busType === "AC" ? "sage" : "neutral"}>
                {bus.busType === "AC" ? "AC" : "NON-AC"}
              </Badge>
            </div>
            <p className="text-xs text-[#58554E] tabular-nums">
              {bus.source} → {bus.destination} · ₹{bus.fare} ·{" "}
              {bus.availableSeats} seats available
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Close modal"
            className="px-2"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-5 space-y-4">
          {!currentPassenger && (
            <div className="flex items-start gap-2.5 p-3 rounded-md bg-[#FEF6E6] border border-[#F0D2A2] text-[#7B4B08] text-xs leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#B97312]" />
              <p>
                Sign in or register a Passenger Pass first so your{" "}
                <strong className="font-semibold">Passenger ID</strong> is
                linked to this ticket.
              </p>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2.5 p-3 rounded-md bg-[#FDF2EE] border border-[#EFC4B8] text-[#A64730] text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error.message}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3.5 text-xs text-[#58554E]">
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-white border border-[#C5D6C9]" />
                Open
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#1F4E3D] border border-[#173C2E]" />
                Selected
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#EFECE4] border border-[#DDD8CC]" />
                Occupied
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => pickNextSeat("Window")}
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium bg-[#ECF2ED] border border-[#C5D6C9] text-[#173C2E] hover:bg-[#DDE9DF] transition-colors"
              >
                <Sparkles className="w-3 h-3 text-[#C2593F]" />
                Auto Window
              </button>
              <button
                type="button"
                onClick={() => pickNextSeat("Aisle")}
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium bg-[#FAF8F3] border border-[#DDD8CC] text-[#58554E] hover:border-[#EFC4B8] hover:bg-[#FDF2EE] hover:text-[#A64730] transition-colors"
              >
                Auto Aisle
              </button>
            </div>
          </div>

          <div className="max-h-72 overflow-y-auto p-4 bg-[#F7F5F0] rounded-md border border-[#E3DFD5]">
            <div className="mb-3 pb-2 border-b border-dashed border-[#D4CFC3] flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#7B776E]">
              <span>2+2 Coach Deck</span>
              <span className="text-[#C2593F] font-semibold">
                Front · Driver ↑
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {seats.map((seatNum) => {
                const isBooked = knownBookedSeats.has(seatNum);
                const isSelected = selectedSeat === seatNum;
                const addAisle = seatNum % 4 === 2;
                const pos = getSeatPosition(seatNum);

                return (
                  <div key={seatNum} className="contents">
                    <button
                      type="button"
                      disabled={isBooked}
                      onClick={() => setSelectedSeat(seatNum)}
                      onMouseEnter={() => !isBooked && setHoveredSeat(seatNum)}
                      onMouseLeave={() => setHoveredSeat(null)}
                      title={`Seat #${seatNum} (${pos})`}
                      aria-label={`Seat ${seatNum} ${pos}${
                        isBooked ? " occupied" : ""
                      }`}
                      aria-pressed={isSelected}
                      className={`h-9.5 rounded-md font-mono text-xs font-medium tabular-nums transition-all duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E3D]/40 ${
                        isBooked
                          ? "bg-[#EFECE4] border border-[#DDD8CC] text-[#9D988E] cursor-not-allowed line-through"
                          : isSelected
                          ? "bg-[#1F4E3D] border border-[#173C2E] text-white font-semibold scale-[1.03] shadow-xs"
                          : "bg-white border border-[#C5D6C9] text-[#1D1C19] hover:border-[#C2593F] hover:bg-[#FDF2EE] hover:text-[#A64730]"
                      }`}
                    >
                      {seatNum}
                    </button>
                    {addAisle && <div aria-hidden="true" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#EFECE4]">
            <div className="text-sm flex items-center gap-2">
              <span className="text-[#58554E]">
                {hoveredSeat && hoveredSeat !== selectedSeat
                  ? "Preview:"
                  : "Selected:"}
              </span>
              {activePreviewSeat ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#E8F0EC] border border-[#C5D6C9] text-[#173C2E]">
                  #{activePreviewSeat} · {getSeatPosition(activePreviewSeat)}
                </span>
              ) : (
                <span className="font-mono text-xs text-[#7B776E]">None</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="md" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                disabled={bookLoading || !selectedSeat}
                onClick={handleConfirmBooking}
              >
                <Check className="w-4 h-4" />
                <span>
                  {bookLoading ? "Booking..." : `Confirm · ₹${bus.fare}`}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
