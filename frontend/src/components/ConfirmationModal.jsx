import { useState, useEffect } from "react";
import { Check, Copy, X } from "lucide-react";
import toast from "react-hot-toast";
import Button from "./ui/Button";

export default function ConfirmationModal({ booking, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!booking) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [booking, onClose]);

  if (!booking) return null;

  const copyId = () => {
    navigator.clipboard.writeText(booking.confirmationId);
    setCopied(true);
    toast.success("Confirmation ID copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D1C19]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-panel-in bg-white rounded-lg border border-[#D4CFC3] max-w-md w-full shadow-[0_20px_48px_rgba(29,28,25,0.2)] overflow-hidden">
        <div className="px-5 py-4 bg-[#E8F0EC] border-b border-[#C5D6C9] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-[#1F4E3D] text-white flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h3
                id="confirmation-modal-title"
                className="text-base font-semibold text-[#173C2E]"
              >
                Boarding Pass Confirmed
              </h3>
              <p className="text-xs text-[#3F5946]">
                Save your confirmation reference before boarding.
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Close confirmation"
            className="px-2 text-[#173C2E]"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-[#FDF2EE] border border-[#EFC4B8] rounded-md px-3.5 py-3 flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#A64730] font-semibold">
                Confirmation Reference
              </p>
              <p className="text-base font-mono font-semibold text-[#1D1C19] mt-0.5 tabular-nums">
                {booking.confirmationId}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={copyId}
              aria-label="Copy confirmation ID"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1F4E3D]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#C2593F]" />
                  <span>Copy</span>
                </>
              )}
            </Button>
          </div>

          <div className="border-t border-dashed border-[#D4CFC3]" />

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm bg-[#FAF8F3] p-4 rounded-md border border-[#E3DFD5]">
            <div>
              <p className="text-[11px] text-[#7B776E]">Passenger</p>
              <p className="font-medium text-[#1D1C19] mt-0.5">
                {booking.passengerName}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#7B776E]">Coach</p>
              <p className="font-medium text-[#1D1C19] mt-0.5">
                {booking.busName}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#7B776E]">Route</p>
              <p className="font-medium text-[#1D1C19] mt-0.5">
                {booking.source} → {booking.destination}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#7B776E]">Journey Date</p>
              <p className="font-mono text-xs font-medium text-[#1D1C19] mt-1 tabular-nums">
                {booking.journeyDate}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#7B776E]">Seat Number</p>
              <p className="font-mono font-semibold text-[#1D1C19] mt-0.5 tabular-nums">
                {booking.seatNumber
                  ? `#${booking.seatNumber}`
                  : `${booking.seatsBooked} seat(s)`}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#7B776E]">Fare Paid</p>
              <p className="font-mono font-semibold text-[#1F4E3D] mt-0.5 tabular-nums">
                ₹{booking.totalFare ?? booking.fare}
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            onClick={onClose}
            className="w-full"
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
