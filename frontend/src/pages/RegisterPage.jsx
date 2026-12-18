import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Check, LogOut, Eye, EyeOff, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import {
  registerPassengerThunk,
  clearPassengerFeedback,
  logoutPassenger,
} from "../store/slices/passengerSlice";
import Button from "../components/ui/Button";
import { FieldLabel, TextInput } from "../components/ui/Field";

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentPassenger, loading, error } = useSelector(
    (state) => state.passenger
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    return () => {
      dispatch(clearPassengerFeedback());
    };
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerPassengerThunk(form));
    if (registerPassengerThunk.fulfilled.match(result)) {
      toast.success(
        result.payload.message || "Passenger Pass activated!"
      );
      setForm({ name: "", email: "", phone: "", password: "" });
      navigate("/");
    } else {
      toast.error(result.payload?.message || "Activation failed.");
    }
  };

  const isPhoneValid = /^[0-9]{10}$/.test(form.phone);

  const previewName =
    form.name || currentPassenger?.name || "Your Name";
  const previewEmail =
    form.email || currentPassenger?.email || "passenger@smartbus.in";
  const previewPhone =
    form.phone || currentPassenger?.phone || "10-digit mobile";
  const isShowingActive = !form.name && !form.email && !form.phone && Boolean(currentPassenger);

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-5 space-y-5">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C2593F]">
            Passenger Pass · Onboarding
          </p>
          <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#1D1C19]">
            Activate your travel pass
          </h1>
          <p className="text-sm text-[#58554E] leading-relaxed">
            Register once to unlock instant seat reservations, digital boarding
            references, and seamless trip management.
          </p>
        </div>

        <div className="rounded-lg overflow-hidden border border-[#173C2E] bg-[#1F4E3D] text-white shadow-[0_6px_18px_rgba(31,78,61,0.16)]">
          <div className="px-4 py-3 bg-[#173C2E] border-b border-white/10 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#C5D6C9]">
              SmartBus · Digital Pass
            </span>
            {isShowingActive ? (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#ECF2ED] text-[#173C2E] font-semibold">
                <Check className="w-3 h-3" />
                Active #{currentPassenger.passengerId}
              </span>
            ) : (
              <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#FEF6E6] text-[#945B0A] font-semibold">
                Live Preview
              </span>
            )}
          </div>

          <div className="p-4 space-y-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#C5D6C9]">
                Pass Holder
              </p>
              <p className="text-base font-semibold text-white truncate mt-0.5">
                {previewName}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 text-xs">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase text-[#C5D6C9]">
                  Email
                </p>
                <p className="text-white/90 truncate mt-0.5">{previewEmail}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-[#C5D6C9]">
                  Mobile
                </p>
                <p className="font-mono text-[#F0D2A2] tabular-nums mt-0.5">
                  {previewPhone}
                </p>
              </div>
            </div>
          </div>

          {currentPassenger && (
            <div className="px-4 py-2.5 bg-[#173C2E]/80 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-[#C5D6C9]">
                Signed in as #{currentPassenger.passengerId}
              </span>
              <button
                type="button"
                onClick={() => dispatch(logoutPassenger())}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#F6B8A8] hover:text-white transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Switch Pass</span>
              </button>
            </div>
          )}
        </div>

        <div className="bg-[#ECF2ED] border border-[#C5D6C9] rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-[#3F5946]">
          <ShieldCheck className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Your Passenger ID stays linked in this browser session so every seat
            you reserve appears automatically under{" "}
            <strong className="font-semibold text-[#173C2E]">My Journeys</strong>.
          </p>
        </div>
      </div>

      <div className="md:col-span-7 bg-white rounded-lg border border-[#DDD8CC] overflow-hidden shadow-[0_2px_6px_rgba(29,28,25,0.04)]">
        <div className="px-6 py-4 bg-[#FAF8F3] border-b border-[#E3DFD5] flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#1D1C19]">
              Pass Holder Details
            </h2>
            <p className="text-xs text-[#7B776E] mt-0.5">
              Complete all fields to issue your unique Passenger ID.
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#FDF2EE] border border-[#EFC4B8] text-[#A64730] font-semibold">
            1-Step Setup
          </span>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-md bg-[#FDF2EE] border border-[#EFC4B8] text-[#A64730] text-xs">
              {error.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <FieldLabel htmlFor="reg-name">Full Name</FieldLabel>
              <TextInput
                id="reg-name"
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
              />
            </div>

            <div>
              <FieldLabel htmlFor="reg-email">Email Address</FieldLabel>
              <TextInput
                id="reg-email"
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="example@gmail.com"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <FieldLabel htmlFor="reg-phone" className="mb-0">
                    Phone Number
                  </FieldLabel>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isPhoneValid
                        ? "text-[#1F4E3D] font-semibold"
                        : "text-[#7B776E]"
                    }`}
                  >
                    {form.phone.length}/10
                  </span>
                </div>
                <TextInput
                  id="reg-phone"
                  required
                  type="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value.replace(/[^0-9]/g, ""),
                    })
                  }
                  placeholder="9876543210"
                  className="font-mono tabular-nums"
                />
              </div>

              <div>
                <FieldLabel htmlFor="reg-password">Account Passcode</FieldLabel>
                <div className="relative">
                  <TextInput
                    id="reg-password"
                    required
                    type={showPassword ? "text" : "password"}
                    minLength={6}
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    placeholder="Min. 6 characters"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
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
            </div>

            <div className="pt-2 space-y-3">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={loading}
                className="w-full"
              >
                {loading ? "Activating Pass..." : "Activate Passenger Pass"}
              </Button>
              <p className="text-center text-xs text-[#58554E]">
                Already registered?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-[#1F4E3D] hover:underline"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
