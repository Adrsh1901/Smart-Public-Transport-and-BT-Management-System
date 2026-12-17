import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Trash2, RefreshCw, ArrowUpDown, Copy, Check } from "lucide-react";
import toast from "react-hot-toast";
import {
  fetchAllBookingsThunk,
  cancelBookingThunk,
} from "../store/slices/bookingSlice";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import { TextInput, SelectInput } from "../components/ui/Field";

export default function AdminDashboardPage() {
  const dispatch = useDispatch();
  const { bookings, fetchLoading, cancelLoadingId, error } = useSelector(
    (state) => state.booking
  );
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState("desc");
  const [confirmingId, setConfirmingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    dispatch(fetchAllBookingsThunk());
  }, [dispatch]);

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const filteredBookings = useMemo(() => {
    const filtered = bookings.filter((b) => {
      const matchesStatus = statusFilter === "ALL" || b.status === statusFilter;
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        b.confirmationId?.toLowerCase().includes(q) ||
        b.passengerName?.toLowerCase().includes(q) ||
        b.passengerEmail?.toLowerCase().includes(q) ||
        b.busName?.toLowerCase().includes(q) ||
        b.source?.toLowerCase().includes(q) ||
        b.destination?.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });

    if (!sortField) return filtered;

    return [...filtered].sort((a, b) => {
      const valA = Number(a[sortField] || 0);
      const valB = Number(b[sortField] || 0);
      return sortDir === "asc" ? valA - valB : valB - valA;
    });
  }, [bookings, statusFilter, query, sortField, sortDir]);

  const confirmedCount = bookings.filter(
    (b) => b.status === "CONFIRMED"
  ).length;
  const cancelledCount = bookings.filter(
    (b) => b.status === "CANCELLED"
  ).length;
  const totalRevenue = bookings
    .filter((b) => b.status === "CONFIRMED")
    .reduce((sum, b) => sum + Number(b.fare || 0), 0);

  const handleCopy = (confirmationId) => {
    navigator.clipboard.writeText(confirmationId);
    setCopiedId(confirmationId);
    toast.success("Confirmation ID copied!");
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleCancel = async (booking) => {
    const result = await dispatch(
      cancelBookingThunk({
        bookingId: booking.bookingId,
        busName: booking.busName,
        source: booking.source,
        destination: booking.destination,
      })
    );
    setConfirmingId(null);
    if (cancelBookingThunk.fulfilled.match(result)) {
      toast.success(result.payload.message || "Booking cancelled.");
    } else {
      toast.error(result.payload?.message || "Failed to cancel booking.");
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-lg overflow-hidden border border-[#173C2E] bg-[#1F4E3D] text-white shadow-[0_2px_8px_rgba(29,28,25,0.08)]">
        <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F0D2A2]" />
              <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#C5D6C9]">
                Operations · Bookings
              </p>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Bookings Ledger
            </h1>
            <p className="text-sm text-[#D7E4DC]">
              Click any summary metric below to filter, sort by seat or fare,
              and manage cancellations.
            </p>
          </div>

          <Button
            variant="outline"
            size="md"
            onClick={() => dispatch(fetchAllBookingsThunk())}
            className="bg-white/95 border-transparent hover:bg-white text-[#173C2E]"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${fetchLoading ? "animate-spin" : ""}`}
            />
            <span>Sync Bookings</span>
          </Button>
        </div>
      </section>

      <div className="bg-white rounded-lg border border-[#DDD8CC] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#EFECE4] shadow-[0_1px_2px_rgba(29,28,25,0.03)] overflow-hidden">
        <button
          type="button"
          onClick={() => setStatusFilter("ALL")}
          className={`p-5 text-left transition-colors hover:bg-[#FAF8F4] ${
            statusFilter === "ALL"
              ? "bg-[#FAF8F3] border-b-2 border-b-[#1D1C19]"
              : ""
          }`}
        >
          <p className="font-mono text-[11px] font-medium text-[#7B776E] uppercase tracking-wider">
            Total Bookings
          </p>
          <p className="text-2xl sm:text-3xl font-semibold text-[#1D1C19] mt-1.5 tabular-nums">
            {bookings.length}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter("CONFIRMED")}
          className={`p-5 text-left transition-colors hover:bg-[#ECF2ED]/50 ${
            statusFilter === "CONFIRMED"
              ? "bg-[#ECF2ED]/60 border-b-2 border-b-[#1F4E3D]"
              : ""
          }`}
        >
          <p className="font-mono text-[11px] font-medium text-[#5E7A65] uppercase tracking-wider">
            Confirmed Seats
          </p>
          <p className="text-2xl sm:text-3xl font-semibold text-[#1F4E3D] mt-1.5 tabular-nums">
            {confirmedCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter("CANCELLED")}
          className={`p-5 text-left transition-colors hover:bg-[#FDF2EE]/60 ${
            statusFilter === "CANCELLED"
              ? "bg-[#FDF2EE]/80 border-b-2 border-b-[#C2593F]"
              : ""
          }`}
        >
          <p className="font-mono text-[11px] font-medium text-[#A64730] uppercase tracking-wider">
            Cancelled Seats
          </p>
          <p className="text-2xl sm:text-3xl font-semibold text-[#C2593F] mt-1.5 tabular-nums">
            {cancelledCount}
          </p>
        </button>

        <div className="p-5 bg-[#FEF6E6]/35">
          <p className="font-mono text-[11px] font-medium text-[#945B0A] uppercase tracking-wider">
            Confirmed Revenue
          </p>
          <p className="text-2xl sm:text-3xl font-semibold text-[#B97312] mt-1.5 tabular-nums">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7B776E] absolute left-3 top-3 pointer-events-none" />
          <TextInput
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by Confirmation ID, passenger, coach, or route..."
            className="pl-9"
          />
        </div>
        <div className="sm:w-48">
          <SelectInput
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by booking status"
          >
            <option value="ALL">All Statuses</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="CANCELLED">Cancelled</option>
          </SelectInput>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-md bg-[#FDF2EE] border border-[#EFC4B8] text-[#A64730] text-sm">
          {error.message}
        </div>
      )}

      <div className="bg-white rounded-lg border border-[#DDD8CC] overflow-x-auto shadow-[0_1px_2px_rgba(29,28,25,0.03)]">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="bg-[#FAF8F3] border-b border-[#E3DFD5] font-mono text-[11px] uppercase tracking-wider text-[#58554E]">
            <tr>
              <th className="px-4 py-3 font-medium">Confirmation ID</th>
              <th className="px-4 py-3 font-medium">Passenger</th>
              <th className="px-4 py-3 font-medium">Coach & Route</th>
              <th className="px-4 py-3 font-medium">
                <button
                  type="button"
                  onClick={() => toggleSort("seatNumber")}
                  className="inline-flex items-center gap-1 hover:text-[#1D1C19]"
                >
                  <span>Seat</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="px-4 py-3 font-medium">
                <button
                  type="button"
                  onClick={() => toggleSort("fare")}
                  className="inline-flex items-center gap-1 hover:text-[#1D1C19]"
                >
                  <span>Fare</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFECE4]">
            {filteredBookings.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-sm text-[#7B776E]"
                >
                  No bookings match the current filters.
                </td>
              </tr>
            ) : (
              filteredBookings.map((b) => {
                const isConfirming = confirmingId === b.bookingId;
                const isCopied = copiedId === b.confirmationId;

                return (
                  <tr
                    key={b.bookingId}
                    className="hover:bg-[#FAF8F4] transition-colors duration-100"
                  >
                    <td className="px-4 py-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleCopy(b.confirmationId)}
                        title="Copy Confirmation ID"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#173C2E] hover:text-[#C2593F] transition-colors"
                      >
                        <span>{b.confirmationId}</span>
                        {isCopied ? (
                          <Check className="w-3 h-3 text-[#1F4E3D]" />
                        ) : (
                          <Copy className="w-3 h-3 opacity-50" />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#1D1C19]">
                        {b.passengerName}
                      </p>
                      <p className="text-xs text-[#7B776E]">
                        {b.passengerEmail}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#1D1C19]">{b.busName}</p>
                      <p className="text-xs text-[#58554E]">
                        {b.source} → {b.destination}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#1D1C19] tabular-nums">
                      #{b.seatNumber}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#1D1C19] tabular-nums">
                      ₹{b.fare}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        tone={
                          b.status === "CANCELLED" ? "terracotta" : "forest"
                        }
                      >
                        {b.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      {b.status === "CONFIRMED" &&
                        (isConfirming ? (
                          <div className="inline-flex items-center gap-1.5">
                            <Button
                              variant="terracotta"
                              size="sm"
                              disabled={cancelLoadingId === b.bookingId}
                              onClick={() => handleCancel(b)}
                            >
                              {cancelLoadingId === b.bookingId
                                ? "..."
                                : "Confirm"}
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
                            onClick={() => setConfirmingId(b.bookingId)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Cancel</span>
                          </Button>
                        ))}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
