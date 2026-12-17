import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  ArrowLeftRight,
  Calendar,
  MapPin,
  RefreshCw,
  Bus as BusIcon,
  SlidersHorizontal,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  searchBusesThunk,
  fetchAllBusesThunk,
  fetchBookedSeatsThunk,
  clearSearchResults,
  setSearchFilters,
} from "../store/slices/busSlice";
import { clearLastConfirmedBooking } from "../store/slices/bookingSlice";
import BusCard from "../components/BusCard";
import SeatBookingModal from "../components/SeatBookingModal";
import ConfirmationModal from "../components/ConfirmationModal";
import Button from "../components/ui/Button";
import { FieldLabel, TextInput, SelectInput } from "../components/ui/Field";

const POPULAR_ROUTES = [
  { source: "Bhopal", destination: "Indore" },
  { source: "Indore", destination: "Ujjain" },
  { source: "Bhopal", destination: "Jabalpur" },
  { source: "Delhi", destination: "Jaipur" },
];

export default function HomePage() {
  const dispatch = useDispatch();
  const {
    buses,
    searchResults,
    searchFilters,
    searchLoading,
    hasSearched,
    error,
  } = useSelector((state) => state.bus);
  const { lastConfirmedBooking } = useSelector((state) => state.booking);

  const [selectedBus, setSelectedBus] = useState(null);
  const [swapRotated, setSwapRotated] = useState(false);
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("DEPARTURE");

  useEffect(() => {
    dispatch(fetchAllBusesThunk());
  }, [dispatch]);

  useEffect(() => {
    if (!hasSearched || !searchFilters.source || !searchFilters.destination) {
      return;
    }
    const interval = setInterval(() => {
      dispatch(searchBusesThunk(searchFilters));
    }, 15000);
    return () => clearInterval(interval);
  }, [dispatch, hasSearched, searchFilters]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchFilters.source.trim() || !searchFilters.destination.trim()) {
      toast.error("Enter both source and destination.");
      return;
    }
    const result = await dispatch(searchBusesThunk(searchFilters));
    if (searchBusesThunk.rejected.match(result)) {
      toast.error(result.payload?.message || "Failed to fetch buses.");
    }
  };

  const handleQuickRoute = async (route) => {
    const nextFilters = {
      ...searchFilters,
      source: route.source,
      destination: route.destination,
    };
    dispatch(
      setSearchFilters({
        source: route.source,
        destination: route.destination,
      })
    );
    const result = await dispatch(searchBusesThunk(nextFilters));
    if (searchBusesThunk.rejected.match(result)) {
      toast.error(result.payload?.message || "Failed to fetch buses.");
    }
  };

  const handleSwap = () => {
    setSwapRotated((prev) => !prev);
    dispatch(
      setSearchFilters({
        source: searchFilters.destination,
        destination: searchFilters.source,
      })
    );
  };

  const handleOpenSeatModal = (bus) => {
    dispatch(fetchBookedSeatsThunk(bus.busId));
    setSelectedBus(bus);
  };

  const activeList = hasSearched ? searchResults : buses;
  const acCount = activeList.filter((b) => b.busType === "AC").length;
  const nonAcCount = activeList.filter((b) => b.busType !== "AC").length;

  const visibleResults = useMemo(() => {
    const filtered = activeList.filter((bus) => {
      if (typeFilter === "AC") return bus.busType === "AC";
      if (typeFilter === "NON_AC") return bus.busType !== "AC";
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "FARE_ASC") return Number(a.fare) - Number(b.fare);
      if (sortBy === "SEATS_DESC") {
        return Number(b.availableSeats) - Number(a.availableSeats);
      }
      return String(a.departureTime || "").localeCompare(
        String(b.departureTime || "")
      );
    });
  }, [activeList, typeFilter, sortBy]);

  return (
    <div className="space-y-8">
      <section className="rounded-lg overflow-hidden border border-[#173C2E] bg-white shadow-[0_2px_10px_rgba(31,78,61,0.08)]">
        <div className="bg-[#1F4E3D] px-5 py-5 sm:px-6 sm:py-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#173C2E]">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F0D2A2]" />
              <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#C5D6C9]">
                Intercity Coach Dispatch
              </p>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Search schedules and reserve seats
            </h1>
            <p className="text-sm text-[#D7E4DC]">
              Check live departures, filter by coach class, pick your exact
              seat, and get an instant boarding reference.
            </p>
          </div>
          {hasSearched && (
            <div className="inline-flex items-center gap-2 text-xs text-[#173C2E] bg-[#ECF2ED] border border-[#C5D6C9] px-2.5 py-1 rounded-md font-mono self-start sm:self-auto shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#1F4E3D] animate-pulse" />
              <span>15s live sync</span>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 space-y-4 bg-white">
          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
          >
            <div className="md:col-span-3">
              <FieldLabel htmlFor="search-source">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C2593F]" />
                  Origin City
                </span>
              </FieldLabel>
              <TextInput
                id="search-source"
                type="text"
                value={searchFilters.source}
                onChange={(e) =>
                  dispatch(setSearchFilters({ source: e.target.value }))
                }
                placeholder="e.g. Bhopal"
              />
            </div>

            <div className="md:col-span-1 flex justify-start md:justify-center">
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={handleSwap}
                title="Swap Cities"
                aria-label="Swap Origin and Destination"
                className="w-full md:w-10 h-10 px-0 hover:border-[#EFC4B8] hover:bg-[#FDF2EE] hover:text-[#A64730]"
              >
                <ArrowLeftRight
                  className={`w-4 h-4 transition-transform duration-200 ${
                    swapRotated ? "rotate-180" : ""
                  }`}
                />
              </Button>
            </div>

            <div className="md:col-span-3">
              <FieldLabel htmlFor="search-destination">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1F4E3D]" />
                  Destination City
                </span>
              </FieldLabel>
              <TextInput
                id="search-destination"
                type="text"
                value={searchFilters.destination}
                onChange={(e) =>
                  dispatch(setSearchFilters({ destination: e.target.value }))
                }
                placeholder="e.g. Indore"
              />
            </div>

            <div className="md:col-span-3">
              <FieldLabel htmlFor="search-date">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#B97312]" />
                  Journey Date
                </span>
              </FieldLabel>
              <TextInput
                id="search-date"
                type="date"
                value={searchFilters.date}
                onChange={(e) =>
                  dispatch(setSearchFilters({ date: e.target.value }))
                }
                className="tabular-nums"
              />
            </div>

            <div className="md:col-span-2">
              <Button
                type="submit"
                variant="primary"
                disabled={searchLoading}
                className="w-full h-10"
              >
                <Search className="w-4 h-4" />
                <span>{searchLoading ? "Searching..." : "Find Buses"}</span>
              </Button>
            </div>
          </form>

          <div className="pt-3 border-t border-[#EFECE4] flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#7B776E] mr-1">
              Quick corridors:
            </span>
            {POPULAR_ROUTES.map((route) => {
              const isActive =
                searchFilters.source.trim().toLowerCase() ===
                  route.source.toLowerCase() &&
                searchFilters.destination.trim().toLowerCase() ===
                  route.destination.toLowerCase();
              return (
                <button
                  key={`${route.source}-${route.destination}`}
                  type="button"
                  onClick={() => handleQuickRoute(route)}
                  className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors duration-150 ${
                    isActive
                      ? "bg-[#FDF2EE] border-[#EFC4B8] text-[#A64730]"
                      : "bg-[#FAF8F3] border-[#E3DFD5] text-[#58554E] hover:border-[#C5D6C9] hover:bg-[#ECF2ED] hover:text-[#173C2E]"
                  }`}
                >
                  {route.source} → {route.destination}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {!hasSearched && (
        <section className="bg-white border border-[#E3DFD5] rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-[#EFECE4] grid grid-cols-1 sm:grid-cols-3">
          <div className="p-5 space-y-1.5">
            <span className="inline-block font-mono text-[11px] font-semibold text-[#A64730] bg-[#FDF2EE] border border-[#EFC4B8] px-2 py-0.5 rounded">
              01 / ROUTE LOOKUP
            </span>
            <h2 className="text-sm font-semibold text-[#1D1C19] pt-1">
              Live Schedule Inventory
            </h2>
            <p className="text-xs text-[#58554E] leading-relaxed">
              Query active routes by origin, destination, and date or click a
              quick corridor above to check live fares.
            </p>
          </div>
          <div className="p-5 space-y-1.5">
            <span className="inline-block font-mono text-[11px] font-semibold text-[#3F5946] bg-[#ECF2ED] border border-[#C5D6C9] px-2 py-0.5 rounded">
              02 / COACH MAP
            </span>
            <h2 className="text-sm font-semibold text-[#1D1C19] pt-1">
              Interactive Seat Selection
            </h2>
            <p className="text-xs text-[#58554E] leading-relaxed">
              Preview window and aisle positions across the 2+2 coach deck
              before locking in your seat.
            </p>
          </div>
          <div className="p-5 space-y-1.5">
            <span className="inline-block font-mono text-[11px] font-semibold text-[#945B0A] bg-[#FEF6E6] border border-[#F0D2A2] px-2 py-0.5 rounded">
              03 / BOARDING PASS
            </span>
            <h2 className="text-sm font-semibold text-[#1D1C19] pt-1">
              Instant Confirmation ID
            </h2>
            <p className="text-xs text-[#58554E] leading-relaxed">
              Receive a unique boarding reference immediately and manage ticket
              cancellations anytime in My Bookings.
            </p>
          </div>
        </section>
      )}

      {(hasSearched || buses.length > 0) && (
        <section className="space-y-3 animate-panel-in">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold text-[#1D1C19]">
                {hasSearched ? "Available Departures" : "All Scheduled Coaches"}
              </h2>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#E8F0EC] text-[#173C2E] border border-[#C5D6C9] tabular-nums">
                {visibleResults.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeList.length > 0 && (
                <>
                  <div className="inline-flex items-center rounded-md border border-[#DDD8CC] bg-white p-0.5 text-xs">
                    {[
                      { id: "ALL", label: `All (${activeList.length})` },
                      { id: "AC", label: `AC (${acCount})` },
                      { id: "NON_AC", label: `Non-AC (${nonAcCount})` },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setTypeFilter(tab.id)}
                        className={`px-2.5 py-1 rounded font-medium transition-colors ${
                          typeFilter === tab.id
                            ? "bg-[#1F4E3D] text-white"
                            : "text-[#58554E] hover:text-[#1D1C19] hover:bg-[#FAF8F3]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#7B776E] hidden sm:block" />
                    <SelectInput
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      aria-label="Sort departures"
                      className="h-8 text-xs w-auto py-0"
                    >
                      <option value="DEPARTURE">Earliest Departure</option>
                      <option value="FARE_ASC">Lowest Fare</option>
                      <option value="SEATS_DESC">Most Seats</option>
                    </SelectInput>
                  </div>
                </>
              )}

              {hasSearched && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => dispatch(clearSearchResults())}
                >
                  All Coaches
                </Button>
              )}

              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  hasSearched
                    ? dispatch(searchBusesThunk(searchFilters))
                    : dispatch(fetchAllBusesThunk())
                }
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${searchLoading ? "animate-spin" : ""}`}
                />
                <span>Refresh</span>
              </Button>
            </div>
          </div>

          {error && (
            <div className="p-3.5 rounded-md bg-[#FDF2EE] border border-[#EFC4B8] text-[#A64730] text-sm">
              {error.message}
            </div>
          )}

          {hasSearched && !searchLoading && searchResults.length === 0 && !error && (
            <div className="bg-white border border-[#DDD8CC] rounded-lg py-12 px-6 text-center space-y-2">
              <BusIcon className="w-6 h-6 mx-auto text-[#C2593F]" />
              <p className="text-sm font-semibold text-[#1D1C19]">
                No coaches scheduled for this route
              </p>
              <p className="text-xs text-[#58554E]">
                No departures found for{" "}
                <span className="font-medium text-[#1D1C19]">
                  {searchFilters.source} → {searchFilters.destination}
                </span>
                . Try a quick corridor above or check all coaches.
              </p>
            </div>
          )}

          {activeList.length > 0 && visibleResults.length === 0 && (
            <div className="bg-white border border-[#DDD8CC] rounded-lg py-8 px-6 text-center space-y-2">
              <p className="text-sm font-medium text-[#1D1C19]">
                No coaches match the selected class filter.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTypeFilter("ALL")}
              >
                Show All Coaches
              </Button>
            </div>
          )}

          {visibleResults.length > 0 && (
            <div className="bg-white border border-[#DDD8CC] rounded-lg divide-y divide-[#EFECE4] overflow-hidden shadow-[0_1px_2px_rgba(29,28,25,0.03)]">
              {visibleResults.map((bus) => (
                <BusCard
                  key={`${bus.busId}-${bus.routeId}`}
                  bus={bus}
                  onSelectSeat={handleOpenSeatModal}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {selectedBus && (
        <SeatBookingModal
          bus={selectedBus}
          onClose={() => setSelectedBus(null)}
        />
      )}

      <ConfirmationModal
        booking={lastConfirmedBooking}
        onClose={() => dispatch(clearLastConfirmedBooking())}
      />
    </div>
  );
}
