import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LogIn,
  Shield,
  UserCheck,
  ArrowRight,
  KeyRound,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  loginPassengerThunk,
  clearPassengerFeedback,
} from "../store/slices/passengerSlice";
import { loginAdminThunk, clearAdminError } from "../store/slices/adminSlice";
import Button from "../components/ui/Button";
import { FieldLabel, TextInput } from "../components/ui/Field";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialMode = searchParams.get("mode") === "admin" ? "admin" : "passenger";
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);

  const [passengerForm, setPassengerForm] = useState({
    email: "",
    password: "",
  });

  const [adminForm, setAdminForm] = useState({
    email: "",
    password: "",
  });

  const { loading: passengerLoading, error: passengerError } = useSelector(
    (state) => state.passenger
  );
  const {
    currentAdmin,
    loginLoading: adminLoading,
    error: adminError,
  } = useSelector((state) => state.admin);

  useEffect(() => {
    const paramMode = searchParams.get("mode");
    if (paramMode === "admin" || paramMode === "passenger") {
      setMode(paramMode);
    }
  }, [searchParams]);

  useEffect(() => {
    return () => {
      dispatch(clearPassengerFeedback());
      dispatch(clearAdminError());
    };
  }, [dispatch]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setSearchParams({ mode: nextMode });
    dispatch(clearPassengerFeedback());
    dispatch(clearAdminError());
  };

  const handlePassengerLogin = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginPassengerThunk(passengerForm));
    if (loginPassengerThunk.fulfilled.match(result)) {
      toast.success("Signed in to Passenger Pass!");
      navigate("/");
    } else {
      toast.error(result.payload?.message || "Invalid email or password.");
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginAdminThunk(adminForm));
    if (loginAdminThunk.fulfilled.match(result)) {
      toast.success("Signed in to Admin Dispatch!");
      navigate("/admin");
    } else {
      toast.error(result.payload?.message || "Invalid admin credentials.");
    }
  };

  const fillDemoAdmin = () => {
    setAdminForm({ email: "admin@hcl.com", password: "admin123" });
  };

  const activeError = mode === "admin" ? adminError : passengerError;

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-5 space-y-5">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C2593F]">
            SmartBus · Authentication
          </p>
          <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#1D1C19]">
            {mode === "admin" ? "Admin Dispatch Portal" : "Sign in to your pass"}
          </h1>
          <p className="text-sm text-[#58554E] leading-relaxed">
            {mode === "admin"
              ? "Access fleet dispatch, route scheduling, passenger records, and live revenue telemetry."
              : "Log in with your registered email and passcode to book seats and manage your journeys."}
          </p>
        </div>

        <div className="rounded-lg overflow-hidden border border-[#173C2E] bg-[#1F4E3D] text-white shadow-[0_6px_18px_rgba(31,78,61,0.16)]">
          <div className="px-4 py-3 bg-[#173C2E] border-b border-white/10 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#C5D6C9]">
              {mode === "admin" ? "Role · Operations" : "Role · Traveler"}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#ECF2ED] text-[#173C2E] font-semibold">
              <KeyRound className="w-3 h-3" />
              JWT Secured
            </span>
          </div>

          <div className="p-4 space-y-3 text-xs text-[#D7E4DC]">
            {mode === "admin" ? (
              <>
                <p className="leading-relaxed">
                  Admin sessions unlock route creation, coach registration,
                  passenger directory, and full booking cancellations.
                </p>
                <div className="bg-[#173C2E] border border-white/10 rounded-md p-3 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F0D2A2]">
                    Seeded Admin Account
                  </p>
                  <p className="font-mono text-white">admin@hcl.com</p>
                  <p className="font-mono text-[#C5D6C9]">Passcode: admin123</p>
                  <button
                    type="button"
                    onClick={fillDemoAdmin}
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#F0D2A2] hover:text-white underline underline-offset-2"
                  >
                    Fill demo credentials
                  </button>
                </div>
                {currentAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#F0D2A2]"
                  >
                    <span>Already signed in ({currentAdmin.email}) · Go to Panel</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </>
            ) : (
              <>
                <p className="leading-relaxed">
                  New to SmartBus? Activate a Passenger Pass in seconds to get
                  your unique Passenger ID and instant boarding passes.
                </p>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#C2593F] hover:bg-[#A64730] text-white font-medium transition-colors"
                >
                  <span>Create Passenger Pass</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="md:col-span-7 bg-white rounded-lg border border-[#DDD8CC] overflow-hidden shadow-[0_2px_6px_rgba(29,28,25,0.04)]">
        <div className="px-6 py-3 bg-[#FAF8F3] border-b border-[#E3DFD5] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center rounded-md border border-[#DDD8CC] bg-[#EFECE4] p-1 text-xs">
            <button
              type="button"
              onClick={() => switchMode("passenger")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-medium transition-all ${
                mode === "passenger"
                  ? "bg-white text-[#1F4E3D] font-semibold shadow-xs"
                  : "text-[#58554E] hover:text-[#1D1C19]"
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Passenger Login</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode("admin")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-medium transition-all ${
                mode === "admin"
                  ? "bg-white text-[#A64730] font-semibold shadow-xs"
                  : "text-[#58554E] hover:text-[#1D1C19]"
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Login</span>
            </button>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#E8F0EC] border border-[#C5D6C9] text-[#173C2E] font-semibold">
            {mode === "admin" ? "Dispatch Access" : "Traveler Access"}
          </span>
        </div>

        <div className="p-6">
          {activeError && (
            <div className="mb-4 p-3 rounded-md bg-[#FDF2EE] border border-[#EFC4B8] text-[#A64730] text-xs">
              {activeError.message}
            </div>
          )}

          {mode === "passenger" ? (
            <form onSubmit={handlePassengerLogin} className="space-y-4">
              <div>
                <FieldLabel htmlFor="login-passenger-email">
                  Email Address
                </FieldLabel>
                <TextInput
                  id="login-passenger-email"
                  required
                  type="email"
                  value={passengerForm.email}
                  onChange={(e) =>
                    setPassengerForm({ ...passengerForm, email: e.target.value })
                  }
                  placeholder="rahul@example.com"
                />
              </div>

              <div>
                <FieldLabel htmlFor="login-passenger-password">
                  Account Passcode
                </FieldLabel>
                <div className="relative">
                  <TextInput
                    id="login-passenger-password"
                    required
                    type={showPassword ? "text" : "password"}
                    value={passengerForm.password}
                    onChange={(e) =>
                      setPassengerForm({
                        ...passengerForm,
                        password: e.target.value,
                      })
                    }
                    placeholder="Enter your passcode"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-2.5 p-1 rounded text-[#7B776E] hover:text-[#1D1C19] hover:bg-[#EFECE4] transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-3">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={passengerLoading}
                  className="w-full"
                >
                  <LogIn className="w-4 h-4" />
                  <span>
                    {passengerLoading ? "Signing In..." : "Sign In as Passenger"}
                  </span>
                </Button>

                <p className="text-center text-xs text-[#58554E]">
                  Don&apos;t have a Passenger Pass yet?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-[#C2593F] hover:text-[#A64730]"
                  >
                    Register here
                  </Link>
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <FieldLabel htmlFor="login-admin-email">
                  Admin Email
                </FieldLabel>
                <TextInput
                  id="login-admin-email"
                  required
                  type="email"
                  value={adminForm.email}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, email: e.target.value })
                  }
                  placeholder="admin@hcl.com"
                />
              </div>

              <div>
                <FieldLabel htmlFor="login-admin-password">
                  Admin Passcode
                </FieldLabel>
                <div className="relative">
                  <TextInput
                    id="login-admin-password"
                    required
                    type={showPassword ? "text" : "password"}
                    value={adminForm.password}
                    onChange={(e) =>
                      setAdminForm({ ...adminForm, password: e.target.value })
                    }
                    placeholder="Enter admin passcode"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-2.5 p-1 rounded text-[#7B776E] hover:text-[#1D1C19] hover:bg-[#EFECE4] transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="terracotta"
                  size="lg"
                  disabled={adminLoading}
                  className="w-full"
                >
                  <Shield className="w-4 h-4" />
                  <span>
                    {adminLoading ? "Verifying Admin..." : "Enter Admin Panel"}
                  </span>
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
