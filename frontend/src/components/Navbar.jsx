import { NavLink, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Bus,
  Ticket,
  UserCheck,
  LayoutList,
  SlidersHorizontal,
  LogOut,
  LogIn,
  Shield,
} from "lucide-react";
import { logoutPassenger } from "../store/slices/passengerSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const { currentPassenger } = useSelector((state) => state.passenger);
  const { currentAdmin } = useSelector((state) => state.admin);

  const passengerLinkClass = ({ isActive }) =>
    `relative flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium transition-all duration-150 whitespace-nowrap ${
      isActive
        ? "bg-[#1F4E3D] text-white font-semibold shadow-[0_1px_2px_rgba(29,28,25,0.12)]"
        : "text-[#4C4942] hover:bg-white hover:text-[#1D1C19]"
    }`;

  const opsLinkClass = ({ isActive }) =>
    `relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-all duration-150 whitespace-nowrap ${
      isActive
        ? "bg-[#FDF2EE] text-[#A64730] font-semibold border border-[#EFC4B8]"
        : "text-[#58554E] border border-transparent hover:bg-[#EFECE4] hover:text-[#1D1C19]"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-xs border-b border-[#DDD8CC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#1D1C19] shrink-0 group"
          >
            <span className="w-8 h-8 bg-[#1F4E3D] text-white rounded-md flex items-center justify-center transition-colors group-hover:bg-[#C2593F] shadow-xs">
              <Bus className="w-4 h-4" />
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-[16px] tracking-tight">
                <span className="text-[#1F4E3D]">Smart</span>
                <span className="text-[#C2593F]">Bus</span>
              </span>
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-[#945B0A] border border-[#F0D2A2] bg-[#FEF6E6] px-1.5 py-0.5 rounded">
                Transit
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-2 overflow-x-auto"
          >
            <div className="flex items-center gap-1 bg-[#EFECE4] border border-[#E3DFD5] p-1 rounded-lg">
              <NavLink to="/" end className={passengerLinkClass}>
                <Bus className="w-3.5 h-3.5 shrink-0" />
                <span>Explore Routes</span>
              </NavLink>
              <NavLink to="/my-bookings" className={passengerLinkClass}>
                <Ticket className="w-3.5 h-3.5 shrink-0" />
                <span>My Journeys</span>
              </NavLink>
              <NavLink to="/register" className={passengerLinkClass}>
                <UserCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Register</span>
              </NavLink>
            </div>

            <span
              className="hidden sm:inline-block h-4 w-px bg-[#DDD8CC] mx-0.5 shrink-0"
              aria-hidden="true"
            />

            <NavLink to="/admin" end className={opsLinkClass}>
              <LayoutList className="w-3.5 h-3.5 shrink-0" />
              <span>Admin Panel</span>
              {currentAdmin && (
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#1F4E3D]"
                  title="Admin signed in"
                />
              )}
            </NavLink>
            <NavLink to="/admin/manage" className={opsLinkClass}>
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>Fleet</span>
            </NavLink>
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          {currentAdmin && (
            <Link
              to="/admin"
              title={`Admin: ${currentAdmin.email}`}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FDF2EE] border border-[#EFC4B8] text-[11px] font-mono font-semibold text-[#A64730]"
            >
              <Shield className="w-3 h-3" />
              <span>ADMIN</span>
            </Link>
          )}

          {currentPassenger ? (
            <div className="flex items-center gap-2.5 bg-[#E8F0EC] border border-[#BCD1C6] pl-2.5 pr-1.5 py-1 rounded-md text-xs">
              <span
                className="w-2 h-2 rounded-full bg-[#1F4E3D] shrink-0"
                aria-hidden="true"
              />
              <span className="font-semibold text-[#173C2E] max-w-[120px] truncate">
                {currentPassenger.name}
              </span>
              <span className="font-mono text-[11px] bg-white/80 text-[#3F5946] px-1.5 py-0.5 rounded border border-[#C5D6C9]">
                #{currentPassenger.passengerId}
              </span>
              <button
                type="button"
                onClick={() => dispatch(logoutPassenger())}
                title="Sign Out Passenger"
                aria-label="Sign Out Passenger"
                className="p-1 rounded text-[#3F5946] hover:text-[#A64730] hover:bg-[#FDF2EE] transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 h-8.5 px-3.5 rounded-md bg-[#C2593F] border border-[#A64730] hover:bg-[#A64730] text-xs font-medium text-white shadow-[0_1px_2px_rgba(29,28,25,0.1)] transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>

      {currentPassenger && (
        <div className="md:hidden border-t border-[#C5D6C9] bg-[#E8F0EC] px-4 py-1.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1F4E3D] shrink-0" />
            <span className="font-semibold text-[#173C2E] truncate">
              {currentPassenger.name}
            </span>
            <span className="font-mono text-[11px] text-[#3F5946]">
              #{currentPassenger.passengerId}
            </span>
          </div>
          <button
            type="button"
            onClick={() => dispatch(logoutPassenger())}
            className="inline-flex items-center gap-1 text-[#A64730] font-medium"
          >
            <LogOut className="w-3 h-3" />
            Sign Out
          </button>
        </div>
      )}
    </header>
  );
}
