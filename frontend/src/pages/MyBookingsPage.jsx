import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  Ticket,
  Trash2,
  RefreshCw,
  ArrowRight,
  Copy,
  Check,
  Compass,
  LogIn,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  fetchMyBookingsThunk,
  cancelBookingThunk,
} from "../store/slices/bookingSlice";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

export default function MyBookingsPage() {
  const dispatch = useDispatch();
  const { currentPassenger } = useSelector((state) => state.passenger);
  const { myBookings, fetchLoading, cancelLoadingId } = useSelector(
    (state) => state.booking
  );

  const [statusTab, setStatusTab] = useState("ALL");
  const [confirmingId, setConfirmingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    if (currentPassenger) {
      dispatch(fetchMyBookingsThunk());
    }
  }, [dispatch, currentPassenger]);

  const confirmedCount = myBookings.filter(
    (b) => b.status === "CONFIRMED"
  ).length;
  const cancelledCount = myBookings.filter(
    (b) => b.status === "CANCELLED"
  ).length;
  const totalSpent = myBookings
    .filter((b) => b.status === "CONFIRMED")
    .reduce((sum, b) => sum + Number(b.totalFare ?? b.fare ?? 0), 0);

  const visibleBookings = myBookings.filter(
    (b) => statusTab === "ALL" || b.status === statusTab
  );

  const handleCopy = (confirmationId) => {
    navigator.clipboard.writeText(confirmationId);
    setCopiedId(confirmationId);
    toast.success("Boarding reference copied!");
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCancel = async (booking) => {
    const result = await dispatch(
      cancelBookingThunk({
        bookingId: booking.bookingId,
      })
    );
    setConfirmingId(null);
    if (cancelBookingThunk.fulfilled.match(result)) {
      toast.success(
        typeof result.payload.availableSeats === "number"
          ? `Reservation released · ${result.payload.availableSeats} seats now open`
          : result.payload.message
      );
    } else {
      toast.error(result.payload?.message || "Cancellation failed.");
    }
  };

  if (!currentPassenger) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-lg border border-[#DDD8CC] overflow-hidden shadow-[0_2px_6px_rgba(29,28,25,0.05)]">
        <div className="bg-[#1F4E3D] px-6 py-5 text-white flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#C5D6C9]">
              Passenger Ledger
            </p>
            <h1 className="text-lg font-semibold mt-0.5">
              Sign In to View Your Journeys
            </h1>
          </div>
          <span className="w-10 h-10 rounded-md bg-white/10 border border-white/15 flex items-center justify-center text-[#F0D2A2]">
            <Ticket className="w-5 h-5" />
          </span>
        </div>

        <div className="p-6 space-y-4 bg-[#FAF8F3]">
          <p className="text-sm text-[#58554E] leading-relaxed">
            Sign in with your Passenger Pass or register a new account to view
            upcoming departures, digital boarding references, and seat
            cancellations.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-[#1F4E3D] hover:bg-[#173C2E] text-white text-sm font-medium transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-[#C2593F] border border-[#A64730] hover:bg-[#A64730] text-white text-sm font-medium transition-colors"
            >
              <span>Create Passenger Pass</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-md bg-white border border-[#D4CFC3] hover:bg-[#EFECE4] text-[#1D1C19] text-sm font-medium transition-colors"
            >
              <span>Browse Coaches</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg overflow-hidden border border-[#173C2E] bg-[#1F4E3D] text-white shadow-[0_2px_8px_rgba(29,28,25,0.08)]">
        <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F0D2A2]" />
              <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#C5D6C9]">
                Personal Travel Ledger
              </p>
            </div>
            <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-white">
              My Journeys
            </h1>
            <p className="text-sm text-[#D7E4DC]">
              Active pass holder:{" "}
              <span className="font-semibold text-white">
                {currentPassenger.name}
              </span>{" "}
              <span className="font-mono text-xs text-[#C5D6C9]">
                · #{currentPassenger.passengerId} · {currentPassenger.email}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="grid grid-cols-3 bg-[#173C2E] border border-white/10 rounded-md divide-x divide-white/10">
              <div className="px-3.5 py-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#C5D6C9]">
                  Active
                </p>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {confirmedCount}
                </p>
              </div>
              <div className="px-3.5 py-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#C5D6C9]">
                  Cancelled
                </p>
                <p className="font-mono text-base font-semibold text-[#F6B8A8] tabular-nums">
                  {cancelledCount}
                </p>
              </div>
              <div className="px-3.5 py-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#C5D6C9]">
                  Fare Total
                </p>
                <p className="font-mono text-base font-semibold text-[#F0D2A2] tabular-nums">
                  ₹{totalSpent.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              size="md"
              onClick={() => dispatch(fetchMyBookingsThunk())}
              className="bg-white/95 border-transparent hover:bg-white text-[#173C2E]"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${fetchLoading ? "animate-spin" : ""}`}
              />
              <span>Sync</span>
            </Button>
          </div>
        </div>
      </section>

      {myBookings.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center rounded-md border border-[#DDD8CC] bg-[#EFECE4] p-1 text-xs">
            {[
              { id: "ALL", label: `All Journeys (${myBookings.length})` },
              { id: "CONFIRMED", label: `Confirmed (${confirmedCount})` },
              { id: "CANCELLED", label: `Cancelled (${cancelledCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusTab(tab.id)}
                className={`px-3 py-1 rounded font-medium transition-all ${
                  statusTab === tab.id
                    ? "bg-white text-[#1D1C19] font-semibold shadow-xs"
                    : "text-[#58554E] hover:text-[#1D1C19]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2593F] hover:text-[#A64730] transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Book another route →</span>
          </Link>
        </div>
      )}

      {myBookings.length === 0 ? (
        <div className="bg-[#FAF8F3] rounded-lg border border-[#DDD8CC] py-12 px-6 text-center space-y-3">
          <div className="w-10 h-10 mx-auto rounded-md bg-[#ECF2ED] border border-[#C5D6C9] flex items-center justify-center text-[#1F4E3D]">
            <Ticket className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#1D1C19]">
              No journeys booked yet
            </p>
            <p className="text-xs text-[#58554E]">
              Explore live intercity departures to reserve your first seat.
            </p>
          </div>
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-[#C2593F] hover:bg-[#A64730] text-white text-xs font-medium transition-colors"
            >
              <span>Explore Schedules</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ) : visibleBookings.length === 0 ? (
        <div className="bg-white rounded-lg border border-[#DDD8CC] py-8 px-6 text-center space-y-2">
          <p className="text-sm text-[#58554E]">
            No {statusTab.toLowerCase()} journeys in your ledger.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setStatusTab("ALL")}
          >
            View All Journeys
          </Button>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-[#DDD8CC] divide-y divide-[#EFECE4] overflow-hidden shadow-[0_1px_2px_rgba(29,28,25,0.03)]">
          {visibleBookings.map((booking) => {
            const isCancelled = booking.status === "CANCELLED";
            const isConfirming = confirmingId === booking.bookingId;
            const isCopied = copiedId === booking.confirmationId;

            return (
              <div
                key={booking.bookingId}
                className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 transition-colors duration-150 ${
                  isCancelled
                    ? "border-l-[#C2593F] bg-[#FAF8F4]/70 hover:bg-[#FDF2EE]/40"
                    : "border-l-[#1F4E3D] bg-white hover:bg-[#ECF2ED]/35"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => handleCopy(booking.confirmationId)}
                      title="Copy Boarding Reference"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#173C2E] bg-[#ECF2ED] border border-[#C5D6C9] hover:border-[#1F4E3D] px-2.5 py-0.5 rounded transition-colors"
                    >
                      <span>{booking.confirmationId}</span>
                      {isCopied ? (
                        <Check className="w-3 h-3 text-[#1F4E3D]" />
                      ) : (
                        <Copy className="w-3 h-3 text-[#5E7A65]" />
                      )}
                    </button>
                    <Badge tone={isCancelled ? "terracotta" : "forest"}>
                      {booking.status}
                    </Badge>
                  </div>
                  <h2 className="text-base font-semibold text-[#1D1C19]">
                    {booking.source} → {booking.destination}
                  </h2>
                  <p className="text-xs text-[#58554E]">
                    Coach: <span className="font-medium">{booking.busName}</span>
                    {booking.departureTime ? ` · ${booking.departureTime}` : ""}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#EFECE4]">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#FAF8F3] border border-[#E3DFD5] rounded-md px-3 py-1.5 text-center min-w-[68px]">
                      <p className="font-mono text-[10px] uppercase text-[#7B776E]">
                        Seat
                      </p>
                      <p className="font-mono text-sm font-semibold text-[#1D1C19] tabular-nums">
                        {booking.seatNumber
                          ? `#${booking.seatNumber}`
                          : `${booking.seatsBooked}`}
                      </p>
                    </div>
                    <div className="bg-[#FEF6E6] border border-[#F0D2A2] rounded-md px-3 py-1.5 text-center min-w-[74px]">
                      <p className="font-mono text-[10px] uppercase text-[#945B0A]">
                        Fare
                      </p>
                      <p className="font-mono text-sm font-semibold text-[#1D1C19] tabular-nums">
                        ₹{booking.totalFare ?? booking.fare}
                      </p>
                    </div>
                  </div>

                  {!isCancelled && (
                    <div className="flex items-center gap-1.5">
                      {isConfirming ? (
                        <div className="animate-panel-in flex items-center gap-1.5">
                          <Button
                            variant="terracotta"
                            size="sm"
                            disabled={cancelLoadingId === booking.bookingId}
                            onClick={() => handleCancel(booking)}
                          >
                            {cancelLoadingId === booking.bookingId
                              ? "Releasing..."
                              : "Confirm Release"}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setConfirmingId(null)}
                          >
                            Keep
                          </Button>
                        </div>
                      ) : (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setConfirmingId(booking.bookingId)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Release Seat</span>
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
