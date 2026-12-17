package HclHackakthon.SmartTransportManagementSystem.controller;

import HclHackakthon.SmartTransportManagementSystem.dto.BookingRequest;
import HclHackakthon.SmartTransportManagementSystem.entity.Booking;
import HclHackakthon.SmartTransportManagementSystem.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    // POST /api/bookings
    @PostMapping
    public ResponseEntity<Booking> bookSeats(
            @RequestBody BookingRequest request,
            Authentication authentication) {
        return ResponseEntity.ok(bookingService.bookSeats(request, authentication));
    }

    // DELETE /api/bookings/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> cancelBooking(
            @PathVariable Long id,
            Authentication authentication) {
        return ResponseEntity.ok(bookingService.cancelBooking(id, authentication));
    }

    // GET /api/bookings (Admin only)
    @GetMapping
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    // GET /api/bookings/my (Current logged-in passenger)
    @GetMapping("/my")
    public ResponseEntity<List<Booking>> getMyBookings(Authentication authentication) {
        return ResponseEntity.ok(bookingService.getMyBookings(authentication));
    }

    // GET /api/bookings/passenger/{passengerId}
    @GetMapping("/passenger/{passengerId}")
    public ResponseEntity<List<Booking>> getBookingsByPassenger(
            @PathVariable Long passengerId,
            Authentication authentication) {
        return ResponseEntity.ok(bookingService.getBookingsByPassengerId(passengerId, authentication));
    }

    // GET /api/bookings/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(
            @PathVariable Long id,
            Authentication authentication) {
        return ResponseEntity.ok(bookingService.getBookingById(id, authentication));
    }
}