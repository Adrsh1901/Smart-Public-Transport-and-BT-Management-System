import { useState } from "react";
import { Clock, ArrowRight, ChevronDown } from "lucide-react";
import { formatTime, formatDate, getDuration } from "../utils/formatters";
import Button from "./ui/Button";
import Badge from "./ui/Badge";

export default function BusCard({ bus, onSelectSeat }) {
  const [expanded, setExpanded] = useState(false);

  const isSoldOut = bus.availableSeats <= 0;
  const isFillingFast = bus.availableSeats > 0 && bus.availableSeats <= 10;
  const bookedSeats = Math.max(0, (bus.totalSeats || 0) - (bus.availableSeats || 0));
  const occupancyPct =
    bus.totalSeats > 0
      ? Math.round((bookedSeats / bus.totalSeats) * 100)
      : 0;

  return (
    <article className="bg-white hover:bg-[#FAF8F4] transition-colors duration-150">
      <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 min-w-[225px]">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-[15px] font-semibold text-[#1D1C19] tracking-tight">
              {bus.busName}
            </h3>
            <Badge tone={bus.busType === "AC" ? "sage" : "neutral"}>
              {bus.busType === "AC" ? "AC Coach" : "Non-AC"}
            </Badge>
            {isFillingFast && <Badge tone="amber">Filling Fast</Badge>}
            {isSoldOut && <Badge tone="terracotta">Sold Out</Badge>}
          </div>
          <div className="flex items-center gap-2 text-xs text-[#7B776E] font-mono">
            <span>{bus.busNumber}</span>
            <span>·</span>
            <span>Route #{bus.routeId}</span>
          </div>
          <div className="flex items-center gap-3 pt-0.5">
            <span className="text-xs text-[#58554E]">
              {formatDate(bus.departureTime)}
            </span>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#5E7A65] hover:text-[#1F4E3D] transition-colors"
            >
              <span>{expanded ? "Hide details" : "Coach details"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 flex-1 justify-between sm:justify-center py-2.5 lg:py-0 border-y lg:border-y-0 border-[#EFECE4]">
          <div className="text-left sm:text-right min-w-[84px]">
            <p className="text-lg font-semibold text-[#1D1C19] tabular-nums leading-tight">
              {formatTime(bus.departureTime)}
            </p>
            <p className="text-xs font-medium text-[#58554E] mt-0.5">
              {bus.source}
            </p>
          </div>

          <div className="flex flex-col items-center min-w-[110px] sm:min-w-[150px]">
            <span className="text-[11px] font-mono text-[#7B776E] flex items-center gap-1 mb-1.5">
              <Clock className="w-3 h-3 text-[#B97312]" />
              {getDuration(bus.departureTime, bus.arrivalTime)}
            </span>
            <div className="w-full flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C2593F] shrink-0" />
              <span className="h-0.5 flex-1 bg-[#C5D6C9] rounded-full" />
              <ArrowRight className="w-3.5 h-3.5 text-[#1F4E3D] shrink-0" />
            </div>
          </div>

          <div className="min-w-[84px]">
            <p className="text-lg font-semibold text-[#1D1C19] tabular-nums leading-tight">
              {bus.arrivalTime ? formatTime(bus.arrivalTime) : "Direct"}
            </p>
            <p className="text-xs font-medium text-[#58554E] mt-0.5">
              {bus.destination}
            </p>
          </div>
        </div>

        <div className="flex sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-3 lg:border-l lg:border-[#EFECE4] lg:pl-6 min-w-[190px]">
          <div className="text-left lg:text-right">
            <p className="text-xl font-semibold text-[#1D1C19] tabular-nums leading-none">
              ₹{bus.fare}
            </p>
            <div className="mt-1.5 flex items-center lg:justify-end gap-2">
              <span
                className={`text-xs font-medium tabular-nums ${
                  isSoldOut
                    ? "text-[#A64730]"
                    : isFillingFast
                    ? "text-[#945B0A]"
                    : "text-[#1F4E3D]"
                }`}
              >
                {isSoldOut
                  ? "No seats left"
                  : `${bus.availableSeats} / ${bus.totalSeats} seats left`}
              </span>
            </div>
            <div className="w-28 h-1.5 bg-[#EFECE4] rounded-full overflow-hidden mt-1.5 lg:ml-auto">
              <div
                className={`h-full transition-all duration-300 ${
                  isSoldOut
                    ? "bg-[#C2593F]"
                    : isFillingFast
                    ? "bg-[#B97312]"
                    : "bg-[#1F4E3D]"
                }`}
                style={{ width: `${occupancyPct}%` }}
              />
            </div>
          </div>

          <Button
            variant={isSoldOut ? "outline" : "primary"}
            size="md"
            disabled={isSoldOut}
            onClick={() => onSelectSeat(bus)}
            className="min-w-[120px]"
          >
            {isSoldOut ? "Coach Full" : "Select Seat"}
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="animate-panel-in px-4 sm:px-5 pb-4 pt-3 bg-[#FAF8F3] border-t border-[#EFECE4] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#7B776E]">
              Coach Occupancy
            </p>
            <p className="font-mono font-semibold text-[#1D1C19] mt-0.5 tabular-nums">
              {occupancyPct}% ({bookedSeats} booked)
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#7B776E]">
              Registration
            </p>
            <p className="font-mono font-semibold text-[#1D1C19] mt-0.5">
              {bus.busNumber}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#7B776E]">
              Seat Layout
            </p>
            <p className="font-medium text-[#1D1C19] mt-0.5 tabular-nums">
              2+2 Coach · {bus.totalSeats} seats
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#7B776E]">
              Service Class
            </p>
            <p className="font-medium text-[#1F4E3D] mt-0.5">
              {bus.busType === "AC" ? "Climate Controlled AC" : "Standard Non-AC"}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
