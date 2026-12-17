import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import {
  Shield,
  LogOut,
  Eye,
  EyeOff,
  LayoutList,
  SlidersHorizontal,
  KeyRound,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  loginAdminThunk,
  logoutAdmin,
  clearAdminError,
} from "../store/slices/adminSlice";
import Button from "./ui/Button";
import { FieldLabel, TextInput } from "./ui/Field";

export default function AdminAuthGate({ children }) {
  const dispatch = useDispatch();
  const { currentAdmin, loginLoading, error } = useSelector(
    (state) => state.admin
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    return () => {
      dispatch(clearAdminError());
    };
  }, [dispatch]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginAdminThunk({ email, password }));
    if (loginAdminThunk.fulfilled.match(result)) {
      toast.success("Admin session authenticated!");
    } else {
      toast.error(result.payload?.message || "Invalid admin credentials.");
    }
  };

  if (!currentAdmin) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg border border-[#DDD8CC] overflow-hidden shadow-[0_4px_14px_rgba(29,28,25,0.06)]">
        <div className="bg-[#1F4E3D] px-6 py-5 text-white flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#C5D6C9]">
              Protected Dispatch Area
            </p>
            <h1 className="text-lg font-semibold mt-0.5">
              Admin Sign In Required
            </h1>
          </div>
          <span className="w-10 h-10 rounded-md bg-white/10 border border-white/15 flex items-center justify-center text-[#F0D2A2]">
            <Shield className="w-5 h-5" />
          </span>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs text-[#58554E] leading-relaxed">
            Sign in with your administrator credentials to manage routes,
            coaches, passengers, and booking operations.
          </p>

          <div className="bg-[#FAF8F3] border border-[#E3DFD5] rounded-md p-3 flex items-center justify-between gap-2 text-xs">
            <div>
              <p className="font-mono text-[10px] uppercase text-[#7B776E]">
                Default Admin
              </p>
              <p className="font-mono text-[#1D1C19] font-medium">
                admin@hcl.com / admin123
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEmail("admin@hcl.com");
                setPassword("admin123");
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#ECF2ED] border border-[#C5D6C9] text-[#173C2E] font-medium hover:bg-[#DDE9DF] transition-colors shrink-0"
            >
              <KeyRound className="w-3 h-3" />
              Fill Demo
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-md bg-[#FDF2EE] border border-[#EFC4B8] text-[#A64730] text-xs">
              {error.message}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3.5">
            <div>
              <FieldLabel htmlFor="gate-admin-email">Admin Email</FieldLabel>
              <TextInput
                id="gate-admin-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@hcl.com"
              />
            </div>

            <div>
              <FieldLabel htmlFor="gate-admin-password">Passcode</FieldLabel>
              <div className="relative">
                <TextInput
                  id="gate-admin-password"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin passcode"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-2.5 p-1 rounded text-[#7B776E] hover:text-[#1D1C19] hover:bg-[#EFECE4]"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="terracotta"
              size="lg"
              disabled={loginLoading}
              className="w-full"
            >
              <Shield className="w-4 h-4" />
              <span>{loginLoading ? "Signing In..." : "Unlock Admin Panel"}</span>
            </Button>
          </form>
        </div>
      </div>
    );
  }

  const tabClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
      isActive
        ? "bg-[#1F4E3D] text-white font-semibold"
        : "text-[#58554E] hover:bg-[#EFECE4] hover:text-[#1D1C19]"
    }`;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#DDD8CC] rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-[0_1px_2px_rgba(29,28,25,0.03)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#A64730] bg-[#FDF2EE] border border-[#EFC4B8] px-2.5 py-1 rounded">
            <Shield className="w-3.5 h-3.5" />
            Admin: {currentAdmin.email}
          </span>

          <div className="flex items-center gap-1 bg-[#FAF8F3] border border-[#E3DFD5] p-1 rounded-md">
            <NavLink to="/admin" end className={tabClass}>
              <LayoutList className="w-3.5 h-3.5" />
              <span>Overview & Bookings</span>
            </NavLink>
            <NavLink to="/admin/manage" className={tabClass}>
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Routes & Fleet</span>
            </NavLink>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            dispatch(logoutAdmin());
            toast.success("Signed out from Admin Panel");
          }}
          className="text-[#A64730] border-[#EFC4B8] hover:bg-[#FDF2EE]"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out Admin</span>
        </Button>
      </div>

      {children}
    </div>
  );
}
