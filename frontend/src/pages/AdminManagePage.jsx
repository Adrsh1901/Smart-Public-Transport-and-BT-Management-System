import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Bus,
  Route as RouteIcon,
  ArrowUpRight,
  Trash2,
  RefreshCw,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  addBusThunk,
  fetchAllBusesThunk,
  deleteBusThunk,
} from "../store/slices/busSlice";
import {
  addRouteThunk,
  fetchAllRoutesThunk,
  deleteRouteThunk,
} from "../store/slices/routeSlice";
import AdminAuthGate from "../components/AdminAuthGate";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import { FieldLabel, TextInput, SelectInput } from "../components/ui/Field";

const SEAT_PRESETS = [28, 36, 40, 52];
const FARE_PRESETS = [150, 250, 350, 500, 750];

function AdminManageContent() {
  const dispatch = useDispatch();
  const { currentAdmin } = useSelector((state) => state.admin);
  const {
    buses,
    addLoading: busLoading,
    fetchLoading: busesFetchLoading,
  } = useSelector((state) => state.bus);
  const {
    routes,
    loading: routeLoading,
    fetchLoading: routesFetchLoading,
  } = useSelector((state) => state.route);

  const [routeForm, setRouteForm] = useState({
    source: "",
    destination: "",
    distanceKm: "",
    fare: "",
  });

  const [busForm, setBusForm] = useState({
    routeId: "",
    busNumber: "",
    busName: "",
    busType: "AC",
    totalSeats: 40,
    departureTime: "08:30 AM",
    arrivalTime: "12:00 PM",
  });

  const syncFleetData = () => {
    dispatch(fetchAllRoutesThunk());
    dispatch(fetchAllBusesThunk());
  };

  useEffect(() => {
    if (currentAdmin) {
      syncFleetData();
    }
  }, [currentAdmin]);

  useEffect(() => {
    if (!busForm.routeId && routes.length > 0) {
      setBusForm((prev) => ({ ...prev, routeId: String(routes[0].id) }));
    }
  }, [routes, busForm.routeId]);

  const handleAddRoute = async (e) => {
    e.preventDefault();
    const result = await dispatch(addRouteThunk(routeForm));
    if (addRouteThunk.fulfilled.match(result)) {
      const created = result.payload;
      toast.success(`Route #${created.id} published (${created.source} → ${created.destination})`);
      setRouteForm({ source: "", destination: "", distanceKm: "", fare: "" });
      setBusForm((prev) => ({ ...prev, routeId: String(created.id) }));
    } else {
      toast.error(result.payload?.message || "Failed to add route.");
    }
  };

  const handleAddBus = async (e) => {
    e.preventDefault();
    if (!busForm.routeId) {
      toast.error("Please select or create a route first.");
      return;
    }
    const result = await dispatch(addBusThunk(busForm));
    if (addBusThunk.fulfilled.match(result)) {
      const created = result.payload;
      toast.success(`Coach ${created.busName} registered (ID #${created.id})`);
      setBusForm((prev) => ({
        ...prev,
        busNumber: "",
        busName: "",
      }));
    } else {
      toast.error(result.payload?.message || "Failed to add coach.");
    }
  };

  const handleDeleteRoute = async (routeId) => {
    const result = await dispatch(deleteRouteThunk(routeId));
    if (deleteRouteThunk.fulfilled.match(result)) {
      toast.success(result.payload.message);
    } else {
      toast.error(result.payload?.message || "Could not delete route.");
    }
  };

  const handleDeleteBus = async (busId) => {
    const result = await dispatch(deleteBusThunk(busId));
    if (deleteBusThunk.fulfilled.match(result)) {
      toast.success(result.payload.message);
    } else {
      toast.error(result.payload?.message || "Could not delete coach.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C2593F]">
            Operations · Fleet & Routes
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#1D1C19]">
            Route & Fleet Dispatch
          </h1>
          <p className="text-sm text-[#58554E]">
            Create a route corridor first, then register coaches assigned to
            that Route ID.
          </p>
        </div>

        <Button variant="outline" size="md" onClick={syncFleetData}>
          <RefreshCw
            className={`w-3.5 h-3.5 ${
              routesFetchLoading || busesFetchLoading ? "animate-spin" : ""
            }`}
          />
          <span>Refresh Fleet</span>
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <section className="bg-white rounded-lg border border-[#A64730]/30 shadow-[0_1px_3px_rgba(29,28,25,0.04)] overflow-hidden">
          <div className="px-5 py-4 bg-[#C2593F] border-b border-[#A64730] flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <RouteIcon className="w-4 h-4 text-[#FEF6E6]" />
              <h2 className="text-sm font-semibold text-white">
                Create Route Corridor
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#FDF2EE] font-semibold">
              Step 01
            </span>
          </div>

          <div className="p-5">
            <form onSubmit={handleAddRoute} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="route-source">Origin City</FieldLabel>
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
                    Destination City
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="route-distance">
                    Distance (km)
                  </FieldLabel>
                  <TextInput
                    id="route-distance"
                    required
                    type="number"
                    min={1}
                    step="0.1"
                    value={routeForm.distanceKm}
                    onChange={(e) =>
                      setRouteForm({ ...routeForm, distanceKm: e.target.value })
                    }
                    placeholder="195"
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

              <div className="pt-1">
                <Button
                  type="submit"
                  variant="terracotta"
                  size="lg"
                  disabled={routeLoading}
                  className="w-full"
                >
                  {routeLoading ? "Publishing Route..." : "Publish Route"}
                </Button>
              </div>
            </form>

            <div className="mt-5 pt-4 border-t border-[#EFECE4]">
              <p className="font-mono text-[11px] font-medium text-[#7B776E] uppercase tracking-wider mb-2.5">
                Active Routes ({routes.length}) — click to assign coach
              </p>
              {routes.length === 0 ? (
                <p className="text-xs text-[#7B776E]">No routes published yet.</p>
              ) : (
                <div className="border border-[#E3DFD5] rounded-md divide-y divide-[#EFECE4] max-h-60 overflow-y-auto">
                  {routes.map((r) => {
                    const isSelected = String(busForm.routeId) === String(r.id);
                    return (
                      <div
                        key={r.id}
                        className={`flex items-center justify-between px-3 py-2 text-xs transition-colors ${
                          isSelected
                            ? "bg-[#FDF2EE]"
                            : "bg-[#FAF8F3] hover:bg-[#ECF2ED]/60"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setBusForm((prev) => ({
                              ...prev,
                              routeId: String(r.id),
                            }));
                            toast.success(`Selected Route #${r.id}`);
                          }}
                          className="flex-1 text-left flex items-center justify-between gap-2 pr-2"
                        >
                          <span className="font-medium text-[#1D1C19]">
                            <span className="font-mono text-[#A64730] font-semibold">
                              #{r.id}
                            </span>{" "}
                            · {r.source} → {r.destination}{" "}
                            <span className="font-mono text-[#7B776E]">
                              ({r.distanceKm} km)
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[#1F4E3D] font-semibold tabular-nums">
                            ₹{r.fare}
                            <ArrowUpRight className="w-3 h-3 text-[#C2593F]" />
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteRoute(r.id)}
                          title="Delete Route"
                          aria-label={`Delete Route ${r.id}`}
                          className="p-1 rounded text-[#7B776E] hover:text-[#A64730] hover:bg-white transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="bg-white rounded-lg border border-[#173C2E]/30 shadow-[0_1px_3px_rgba(29,28,25,0.04)] overflow-hidden">
          <div className="px-5 py-4 bg-[#1F4E3D] border-b border-[#173C2E] flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <Bus className="w-4 h-4 text-[#F0D2A2]" />
              <h2 className="text-sm font-semibold text-white">
                Register Coach to Route
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#C5D6C9] font-semibold">
              Step 02
            </span>
          </div>

          <div className="p-5">
            <form onSubmit={handleAddBus} className="space-y-4">
              <div>
                <FieldLabel htmlFor="bus-route-id">Assigned Route</FieldLabel>
                <SelectInput
                  id="bus-route-id"
                  required
                  value={busForm.routeId}
                  onChange={(e) =>
                    setBusForm({ ...busForm, routeId: e.target.value })
                  }
                >
                  <option value="">Select a route...</option>
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      #{r.id} · {r.source} → {r.destination} (₹{r.fare})
                    </option>
                  ))}
                </SelectInput>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="bus-number">
                    Registration Number
                  </FieldLabel>
                  <TextInput
                    id="bus-number"
                    required
                    type="text"
                    value={busForm.busNumber}
                    onChange={(e) =>
                      setBusForm({ ...busForm, busNumber: e.target.value })
                    }
                    placeholder="MP04-XY-4321"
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
                    placeholder="Bhopal Express"
                  />
                </div>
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel htmlFor="bus-dep">Departure Time</FieldLabel>
                  <TextInput
                    id="bus-dep"
                    required
                    type="text"
                    value={busForm.departureTime}
                    onChange={(e) =>
                      setBusForm({ ...busForm, departureTime: e.target.value })
                    }
                    placeholder="08:30 AM"
                    className="font-mono"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="bus-arr">Arrival Time</FieldLabel>
                  <TextInput
                    id="bus-arr"
                    type="text"
                    value={busForm.arrivalTime}
                    onChange={(e) =>
                      setBusForm({ ...busForm, arrivalTime: e.target.value })
                    }
                    placeholder="12:00 PM"
                    className="font-mono"
                  />
                </div>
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
          </div>
        </section>
      </div>

      <section className="bg-white rounded-lg border border-[#DDD8CC] overflow-hidden shadow-[0_1px_2px_rgba(29,28,25,0.03)]">
        <div className="px-5 py-3.5 bg-[#FAF8F3] border-b border-[#E3DFD5] flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#1D1C19]">
            Live Fleet Inventory ({buses.length})
          </h2>
          <span className="font-mono text-[11px] text-[#7B776E]">
            Active coaches & seat availability
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-[#FAF8F3] border-b border-[#E3DFD5] font-mono text-[11px] uppercase tracking-wider text-[#58554E]">
              <tr>
                <th className="px-4 py-3 font-medium">Coach</th>
                <th className="px-4 py-3 font-medium">Class</th>
                <th className="px-4 py-3 font-medium">Corridor</th>
                <th className="px-4 py-3 font-medium">Schedule</th>
                <th className="px-4 py-3 font-medium">Seats</th>
                <th className="px-4 py-3 font-medium">Fare</th>
                <th className="px-4 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4]">
              {buses.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-8 text-center text-xs text-[#7B776E]"
                  >
                    No coaches registered yet.
                  </td>
                </tr>
              ) : (
                buses.map((b) => (
                  <tr key={b.busId} className="hover:bg-[#FAF8F4]">
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#1D1C19]">{b.busName}</p>
                      <p className="font-mono text-xs text-[#7B776E]">
                        #{b.busId} · {b.busNumber}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={b.busType === "AC" ? "sage" : "neutral"}>
                        {b.busType || "AC"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#1D1C19] font-medium">
                      {b.source} → {b.destination}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[#58554E]">
                      {b.departureTime}
                      {b.arrivalTime ? ` → ${b.arrivalTime}` : ""}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">
                      <span className="font-semibold text-[#1F4E3D]">
                        {b.availableSeats}
                      </span>{" "}
                      / {b.totalSeats}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#1D1C19] tabular-nums">
                      ₹{b.fare}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteBus(b.busId)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default function AdminManagePage() {
  return (
    <AdminAuthGate>
      <AdminManageContent />
    </AdminAuthGate>
  );
}
