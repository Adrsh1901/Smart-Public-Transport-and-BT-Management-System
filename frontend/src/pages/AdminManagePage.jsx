import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bus, Route as RouteIcon, ArrowUpRight } from "lucide-react";
import toast from "react-hot-toast";
import { addBusThunk } from "../store/slices/busSlice";
import { addRouteThunk } from "../store/slices/routeSlice";
import { toBackendLocalDateTime } from "../utils/formatters";
import Button from "../components/ui/Button";
import { FieldLabel, TextInput, SelectInput } from "../components/ui/Field";

const SEAT_PRESETS = [28, 36, 40, 52];
const FARE_PRESETS = [250, 350, 500, 750];

export default function AdminManagePage() {
  const dispatch = useDispatch();
  const { buses, addLoading: busLoading } = useSelector((state) => state.bus);
  const { routes, loading: routeLoading } = useSelector((state) => state.route);

  const [busForm, setBusForm] = useState({
    busNumber: "",
    busName: "",
    busType: "AC",
    totalSeats: 40,
  });

  const [routeForm, setRouteForm] = useState({
    busId: "",
    source: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    fare: "",
  });

  const handleAddBus = async (e) => {
    e.preventDefault();
    const result = await dispatch(addBusThunk(busForm));
    if (addBusThunk.fulfilled.match(result)) {
      const createdBus = result.payload.data;
      toast.success(
        `${result.payload.message} (Bus ID: ${createdBus.busId})`
      );
      setBusForm({ busNumber: "", busName: "", busType: "AC", totalSeats: 40 });
      setRouteForm((prev) => ({ ...prev, busId: String(createdBus.busId) }));
    } else {
      toast.error(result.payload?.message || "Failed to add bus.");
    }
  };

  const handleAddRoute = async (e) => {
    e.preventDefault();
    const payload = {
      ...routeForm,
      departureTime: toBackendLocalDateTime(routeForm.departureTime),
      arrivalTime: toBackendLocalDateTime(routeForm.arrivalTime),
    };

    const result = await dispatch(addRouteThunk(payload));
    if (addRouteThunk.fulfilled.match(result)) {
      toast.success(
        `${result.payload.message} (Route ID: ${result.payload.data.routeId})`
      );
      setRouteForm({
        busId: routeForm.busId,
        source: "",
        destination: "",
        departureTime: "",
        arrivalTime: "",
        fare: "",
      });
    } else {
      toast.error(result.payload?.message || "Failed to add route.");
    }
  };

  const selectBusForRoute = (busId) => {
    setRouteForm((prev) => ({ ...prev, busId: String(busId) }));
    toast.success(`Bus #${busId} selected in Route Dispatch`);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C2593F]">
          Operations · Fleet
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#1D1C19]">
          Fleet & Route Dispatch
        </h1>
        <p className="text-sm text-[#58554E]">
          Register a coach first, then assign schedules and fares using its Bus
          ID.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <section className="bg-white rounded-lg border border-[#173C2E]/30 shadow-[0_1px_3px_rgba(29,28,25,0.04)] overflow-hidden">
          <div className="px-5 py-4 bg-[#1F4E3D] border-b border-[#173C2E] flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <Bus className="w-4 h-4 text-[#F0D2A2]" />
              <h2 className="text-sm font-semibold text-white">
                Register New Coach
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#C5D6C9] font-semibold">
              Step 01
            </span>
          </div>

          <div className="p-5">
            <form onSubmit={handleAddBus} className="space-y-4">
              <div>
                <FieldLabel htmlFor="bus-number">Registration Number</FieldLabel>
                <TextInput
                  id="bus-number"
                  required
                  type="text"
                  value={busForm.busNumber}
                  onChange={(e) =>
                    setBusForm({ ...busForm, busNumber: e.target.value })
                  }
                  placeholder="MP04AB1234"
                  className="font-mono uppercase"
                />
              </div>

              <div>
                <FieldLabel htmlFor="bus-name">Coach Name</FieldLabel>
                <TextInput
                  id="bus-name"
                  required
                  type="text"
                  value={busForm.busName}
                  onChange={(e) =>
                    setBusForm({ ...busForm, busName: e.target.value })
                  }
                  placeholder="MP Express"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="bus-type">Coach Class</FieldLabel>
                  <SelectInput
                    id="bus-type"
                    value={busForm.busType}
                    onChange={(e) =>
                      setBusForm({ ...busForm, busType: e.target.value })
                    }
                  >
                    <option value="AC">AC</option>
                    <option value="NON_AC">NON_AC</option>
                  </SelectInput>
                </div>
                <div>
                  <FieldLabel htmlFor="bus-seats">Total Seats</FieldLabel>
                  <TextInput
                    id="bus-seats"
                    required
                    type="number"
                    min={1}
                    max={80}
                    value={busForm.totalSeats}
                    onChange={(e) =>
                      setBusForm({ ...busForm, totalSeats: e.target.value })
                    }
                    className="font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#7B776E] mr-1">
                  Presets:
                </span>
                {SEAT_PRESETS.map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() =>
                      setBusForm((prev) => ({ ...prev, totalSeats: count }))
                    }
                    className={`px-2 py-0.5 rounded font-mono text-xs border transition-colors ${
                      Number(busForm.totalSeats) === count
                        ? "bg-[#E8F0EC] border-[#1F4E3D] text-[#173C2E] font-semibold"
                        : "bg-[#FAF8F3] border-[#E3DFD5] text-[#58554E] hover:border-[#C5D6C9]"
                    }`}
                  >
                    {count} seats
                  </button>
                ))}
              </div>

              <div className="pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={busLoading}
                  className="w-full"
                >
                  {busLoading ? "Adding Coach..." : "Add Coach to Fleet"}
                </Button>
              </div>
            </form>

            {buses.length > 0 && (
              <div className="mt-5 pt-4 border-t border-[#EFECE4]">
                <p className="font-mono text-[11px] font-medium text-[#7B776E] uppercase tracking-wider mb-2.5">
                  Recently Added Coaches (click to assign route)
                </p>
                <div className="border border-[#E3DFD5] rounded-md divide-y divide-[#EFECE4]">
                  {buses.map((b) => {
                    const isSelected = String(routeForm.busId) === String(b.busId);
                    return (
                      <button
                        key={b.busId}
                        type="button"
                        onClick={() => selectBusForRoute(b.busId)}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors ${
                          isSelected
                            ? "bg-[#FDF2EE] text-[#1D1C19]"
                            : "bg-[#FAF8F3] hover:bg-[#ECF2ED]/60"
                        }`}
                      >
                        <span className="font-medium text-[#1D1C19]">
                          <span className="font-mono text-[#1F4E3D] font-semibold">
                            #{b.busId}
                          </span>{" "}
                          · {b.busName}{" "}
                          <span className="font-mono text-[#7B776E]">
                            ({b.busNumber})
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[#58554E] tabular-nums">
                          {b.busType} · {b.totalSeats} seats
                          <ArrowUpRight className="w-3 h-3 text-[#C2593F]" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="bg-white rounded-lg border border-[#A64730]/30 shadow-[0_1px_3px_rgba(29,28,25,0.04)] overflow-hidden">
          <div className="px-5 py-4 bg-[#C2593F] border-b border-[#A64730] flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <RouteIcon className="w-4 h-4 text-[#FEF6E6]" />
              <h2 className="text-sm font-semibold text-white">
                Schedule New Route
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#FDF2EE] font-semibold">
              Step 02
            </span>
          </div>

          <div className="p-5">
            <form onSubmit={handleAddRoute} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="route-bus-id">Bus ID</FieldLabel>
                  <TextInput
                    id="route-bus-id"
                    required
                    type="number"
                    min={1}
                    value={routeForm.busId}
                    onChange={(e) =>
                      setRouteForm({ ...routeForm, busId: e.target.value })
                    }
                    placeholder="1"
                    className="font-mono tabular-nums"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="route-fare">Fare (₹)</FieldLabel>
                  <TextInput
                    id="route-fare"
                    required
                    type="number"
                    min={1}
                    value={routeForm.fare}
                    onChange={(e) =>
                      setRouteForm({ ...routeForm, fare: e.target.value })
                    }
                    placeholder="350"
                    className="font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#7B776E] mr-1">
                  Quick fare:
                </span>
                {FARE_PRESETS.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() =>
                      setRouteForm((prev) => ({
                        ...prev,
                        fare: String(amount),
                      }))
                    }
                    className={`px-2 py-0.5 rounded font-mono text-xs border transition-colors ${
                      Number(routeForm.fare) === amount
                        ? "bg-[#FEF6E6] border-[#B97312] text-[#945B0A] font-semibold"
                        : "bg-[#FAF8F3] border-[#E3DFD5] text-[#58554E] hover:border-[#F0D2A2]"
                    }`}
                  >
                    ₹{amount}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="route-source">Origin</FieldLabel>
                  <TextInput
                    id="route-source"
                    required
                    type="text"
                    value={routeForm.source}
                    onChange={(e) =>
                      setRouteForm({ ...routeForm, source: e.target.value })
                    }
                    placeholder="Bhopal"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="route-destination">
                    Destination
                  </FieldLabel>
                  <TextInput
                    id="route-destination"
                    required
                    type="text"
                    value={routeForm.destination}
                    onChange={(e) =>
                      setRouteForm({
                        ...routeForm,
                        destination: e.target.value,
                      })
                    }
                    placeholder="Indore"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="route-dep">Departure Time</FieldLabel>
                  <TextInput
                    id="route-dep"
                    required
                    type="datetime-local"
                    value={routeForm.departureTime}
                    onChange={(e) =>
                      setRouteForm({
                        ...routeForm,
                        departureTime: e.target.value,
                      })
                    }
                    className="tabular-nums text-xs"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="route-arr">Arrival Time</FieldLabel>
                  <TextInput
                    id="route-arr"
                    required
                    type="datetime-local"
                    value={routeForm.arrivalTime}
                    onChange={(e) =>
                      setRouteForm({
                        ...routeForm,
                        arrivalTime: e.target.value,
                      })
                    }
                    className="tabular-nums text-xs"
                  />
                </div>
              </div>

              <div className="pt-1">
                <Button
                  type="submit"
                  variant="terracotta"
                  size="lg"
                  disabled={routeLoading}
                  className="w-full"
                >
                  {routeLoading ? "Adding Route..." : "Publish Route Schedule"}
                </Button>
              </div>
            </form>

            {routes.length > 0 && (
              <div className="mt-5 pt-4 border-t border-[#EFECE4]">
                <p className="font-mono text-[11px] font-medium text-[#7B776E] uppercase tracking-wider mb-2.5">
                  Recently Published Routes
                </p>
                <div className="border border-[#E3DFD5] rounded-md divide-y divide-[#EFECE4]">
                  {routes.map((r) => (
                    <div
                      key={r.routeId}
                      className="flex items-center justify-between px-3 py-2 text-xs bg-[#FAF8F3]"
                    >
                      <span className="font-medium text-[#1D1C19]">
                        <span className="font-mono text-[#A64730] font-semibold">
                          Route #{r.routeId}
                        </span>{" "}
                        <span className="font-mono text-[#7B776E]">
                          (Bus #{r.busId})
                        </span>{" "}
                        · {r.source} → {r.destination}
                      </span>
                      <span className="font-mono text-[#1F4E3D] font-semibold tabular-nums">
                        ₹{r.fare}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
