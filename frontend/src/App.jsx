import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminManagePage from "./pages/AdminManagePage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1D1C19]">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: "#FFFFFF",
              color: "#1D1C19",
              border: "1px solid #DDD8CC",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: 500,
              boxShadow: "0 6px 16px rgba(29, 28, 25, 0.08)",
            },
          }}
        />
        <Navbar />
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-9">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/my-bookings" element={<MyBookingsPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/manage" element={<AdminManagePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="border-t border-[#C5D6C9] bg-[#ECF2ED]/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#3F5946]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1F4E3D]" />
              <span className="font-bold tracking-tight">
                <span className="text-[#1F4E3D]">Smart</span>
                <span className="text-[#C2593F]">Bus</span>
              </span>
              <span>·</span>
              <span>Intercity Coach Scheduling & Seat Inventory</span>
            </div>
            <span className="font-mono text-[11px] text-[#173C2E] bg-white/70 border border-[#C5D6C9] px-2 py-0.5 rounded">
              Live 15s route sync enabled
            </span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
