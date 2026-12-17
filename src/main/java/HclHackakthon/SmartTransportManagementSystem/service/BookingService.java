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
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BusRepository busRepository;
    private final PassengerRepository passengerRepository;

    @Transactional
    public Booking bookSeats(BookingRequest request) {
        Passenger passenger = passengerRepository.findById(request.getPassengerId())
                .orElseThrow(() -> new ResourceNotFoundException("Passenger not found with id: " + request.getPassengerId()));

        Bus bus = busRepository.findById(request.getBusId())
                .orElseThrow(() -> new ResourceNotFoundException("Bus not found with id: " + request.getBusId()));

        if (request.getSeatsBooked() <= 0) {
            throw new IllegalArgumentException("Seats booked must be greater than 0");
        }
        if (bus.getAvailableSeats() < request.getSeatsBooked()) {
            throw new IllegalArgumentException("Not enough available seats");
        }

        bus.setAvailableSeats(bus.getAvailableSeats() - request.getSeatsBooked());
        busRepository.save(bus);

        Booking booking = new Booking();
        booking.setPassenger(passenger);
        booking.setBus(bus);
        booking.setSeatsBooked(request.getSeatsBooked());
        booking.setTotalFare(request.getSeatsBooked() * bus.getRoute().getFare());
        booking.setBookingTime(LocalDateTime.now());
        booking.setStatus("CONFIRMED");

        return bookingRepository.save(booking);
    }

    @Transactional
    public String cancelBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));

        if ("CANCELLED".equals(booking.getStatus())) {
            throw new IllegalArgumentException("Booking is already cancelled");
        }

        Bus bus = booking.getBus();
        bus.setAvailableSeats(bus.getAvailableSeats() + booking.getSeatsBooked());
        busRepository.save(bus);

        booking.setStatus("CANCELLED");
        bookingRepository.save(booking);

        return "Booking cancelled and seats restored";
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
    }
}