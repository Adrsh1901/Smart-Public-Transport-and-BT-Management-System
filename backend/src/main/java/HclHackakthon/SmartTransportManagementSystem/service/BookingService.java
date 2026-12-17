package HclHackakthon.SmartTransportManagementSystem.service;

import HclHackakthon.SmartTransportManagementSystem.dto.BookingRequest;
import HclHackakthon.SmartTransportManagementSystem.entity.Booking;
import HclHackakthon.SmartTransportManagementSystem.entity.Bus;
import HclHackakthon.SmartTransportManagementSystem.entity.Passenger;
import HclHackakthon.SmartTransportManagementSystem.exception.ResourceNotFoundException;
import HclHackakthon.SmartTransportManagementSystem.repository.BookingRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.BusRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.PassengerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BusRepository busRepository;
    private final PassengerRepository passengerRepository;

    @Transactional
    public Booking bookSeats(BookingRequest request, Authentication auth) {
        Passenger passenger = resolvePassenger(request.getPassengerId(), auth);

        Bus bus = busRepository.findById(request.getBusId())
                .orElseThrow(() -> new ResourceNotFoundException("Bus not found with id: " + request.getBusId()));

        int seatsToBook = request.getSeatsBooked();
        if (seatsToBook <= 0 && request.getSeatNumber() != null) {
            seatsToBook = 1;
        }
        if (seatsToBook <= 0) {
            throw new IllegalArgumentException("Seats booked must be greater than 0");
        }
        if (bus.getAvailableSeats() < seatsToBook) {
            throw new IllegalArgumentException("Not enough available seats");
        }

        if (request.getSeatNumber() != null) {
            int seatNum = request.getSeatNumber();
            if (seatNum < 1 || seatNum > bus.getTotalSeats()) {
                throw new IllegalArgumentException("Invalid seat number: " + seatNum);
            }
            if (bookingRepository.existsByBusIdAndSeatNumberAndStatus(bus.getId(), seatNum, "CONFIRMED")) {
                throw new IllegalArgumentException("Seat #" + seatNum + " is already booked on this coach");
            }
        }

        bus.setAvailableSeats(bus.getAvailableSeats() - seatsToBook);
        busRepository.save(bus);

        Booking booking = new Booking();
        booking.setPassenger(passenger);
        booking.setBus(bus);
        booking.setSeatsBooked(seatsToBook);
        booking.setSeatNumber(request.getSeatNumber());
        booking.setConfirmationId("SB-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase());
        booking.setTotalFare(seatsToBook * bus.getRoute().getFare());
        booking.setBookingTime(LocalDateTime.now());
        booking.setStatus("CONFIRMED");

        return bookingRepository.save(booking);
    }

    @Transactional
    public Map<String, Object> cancelBooking(Long id, Authentication auth) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));

        enforceOwnershipOrAdmin(booking, auth);

        if ("CANCELLED".equals(booking.getStatus())) {
            throw new IllegalArgumentException("Booking is already cancelled");
        }

        Bus bus = booking.getBus();
        bus.setAvailableSeats(Math.min(bus.getTotalSeats(), bus.getAvailableSeats() + booking.getSeatsBooked()));
        busRepository.save(bus);

        booking.setStatus("CANCELLED");
        Booking saved = bookingRepository.save(booking);

        return Map.of(
                "message", "Booking cancelled and seats restored",
                "data", saved,
                "availableSeats", bus.getAvailableSeats()
        );
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getMyBookings(Authentication auth) {
        Passenger passenger = passengerRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new ResourceNotFoundException("Passenger not found for email: " + auth.getName()));
        return bookingRepository.findByPassengerId(passenger.getId());
    }

    public List<Booking> getBookingsByPassengerId(Long passengerId, Authentication auth) {
        if (!isAdmin(auth)) {
            Passenger current = passengerRepository.findByEmail(auth.getName())
                    .orElseThrow(() -> new AccessDeniedException("Passenger account not found"));
            if (!current.getId().equals(passengerId)) {
                throw new AccessDeniedException("You can only view your own bookings");
            }
        }
        return bookingRepository.findByPassengerId(passengerId);
    }

    public Booking getBookingById(Long id, Authentication auth) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
        enforceOwnershipOrAdmin(booking, auth);
        return booking;
    }

    private Passenger resolvePassenger(Long requestedPassengerId, Authentication auth) {
        if (auth != null && !isAdmin(auth)) {
            Passenger current = passengerRepository.findByEmail(auth.getName())
                    .orElseThrow(() -> new ResourceNotFoundException("Passenger not found for email: " + auth.getName()));
            if (requestedPassengerId != null && !current.getId().equals(requestedPassengerId)) {
                throw new AccessDeniedException("You can only create bookings for your own account");
            }
            return current;
        }
        if (requestedPassengerId == null) {
            throw new IllegalArgumentException("passengerId is required");
        }
        return passengerRepository.findById(requestedPassengerId)
                .orElseThrow(() -> new ResourceNotFoundException("Passenger not found with id: " + requestedPassengerId));
    }

    private void enforceOwnershipOrAdmin(Booking booking, Authentication auth) {
        if (auth != null && !isAdmin(auth)) {
            String ownerEmail = booking.getPassenger().getEmail();
            if (!ownerEmail.equalsIgnoreCase(auth.getName())) {
                throw new AccessDeniedException("You do not have permission to access this booking");
            }
        }
    }

    private boolean isAdmin(Authentication auth) {
        return auth != null && auth.getAuthorities().stream()
                .anyMatch(a -> "ROLE_ADMIN".equals(a.getAuthority()));
    }
}