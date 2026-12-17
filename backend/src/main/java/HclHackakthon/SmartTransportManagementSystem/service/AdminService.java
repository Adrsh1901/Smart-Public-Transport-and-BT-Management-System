package HclHackakthon.SmartTransportManagementSystem.service;

import HclHackakthon.SmartTransportManagementSystem.dto.AdminLoginRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.AdminLoginResponse;
import HclHackakthon.SmartTransportManagementSystem.entity.Admin;
import HclHackakthon.SmartTransportManagementSystem.entity.Booking;
import HclHackakthon.SmartTransportManagementSystem.entity.Passenger;
import HclHackakthon.SmartTransportManagementSystem.repository.AdminRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.BookingRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.BusRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.PassengerRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.RouteRepository;
import HclHackakthon.SmartTransportManagementSystem.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final AdminRepository adminRepository;
    private final RouteRepository routeRepository;
    private final BusRepository busRepository;
    private final PassengerRepository passengerRepository;
    private final BookingRepository bookingRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AdminLoginResponse login(AdminLoginRequest request) {
        Admin admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid admin email or password"));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new IllegalArgumentException("Invalid admin email or password");
        }

        String token = jwtUtil.generateToken(admin.getEmail(), "ADMIN");
        return new AdminLoginResponse(token, "ADMIN", admin.getEmail());
    }

    public Map<String, Object> getDashboardStats() {
        List<Booking> allBookings = bookingRepository.findAll();
        long confirmedBookings = allBookings.stream()
                .filter(b -> "CONFIRMED".equals(b.getStatus()))
                .count();
        long cancelledBookings = allBookings.stream()
                .filter(b -> "CANCELLED".equals(b.getStatus()))
                .count();
        double totalRevenue = allBookings.stream()
                .filter(b -> "CONFIRMED".equals(b.getStatus()))
                .mapToDouble(Booking::getTotalFare)
                .sum();

        return Map.of(
                "totalRoutes", routeRepository.count(),
                "totalBuses", busRepository.count(),
                "totalPassengers", passengerRepository.count(),
                "totalBookings", allBookings.size(),
                "confirmedBookings", confirmedBookings,
                "cancelledBookings", cancelledBookings,
                "totalRevenue", totalRevenue
        );
    }

    public List<Passenger> getAllPassengers() {
        return passengerRepository.findAll();
    }
}