package HclHackakthon.SmartTransportManagementSystem.service;

import HclHackakthon.SmartTransportManagementSystem.dto.BusRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.BusSearchResponse;
import HclHackakthon.SmartTransportManagementSystem.entity.Bus;
import HclHackakthon.SmartTransportManagementSystem.entity.Route;
import HclHackakthon.SmartTransportManagementSystem.exception.ResourceNotFoundException;
import HclHackakthon.SmartTransportManagementSystem.repository.BookingRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.BusRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.RouteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class BusService {

    private final BusRepository busRepository;
    private final RouteRepository routeRepository;
    private final BookingRepository bookingRepository;

    public Bus addBus(BusRequest request) {
        if (busRepository.existsByBusNumber(request.getBusNumber())) {
            throw new IllegalArgumentException("Bus number already exists");
        }
        if (request.getTotalSeats() <= 0) {
            throw new IllegalArgumentException("Total seats must be greater than 0");
        }

        Route route = routeRepository.findById(request.getRouteId())
                .orElseThrow(() -> new ResourceNotFoundException("Route not found with id: " + request.getRouteId()));

        Bus bus = new Bus();
        bus.setBusNumber(request.getBusNumber());
        bus.setBusName(request.getBusName());
        bus.setBusType(request.getBusType() != null && !request.getBusType().isBlank()
                ? request.getBusType().toUpperCase()
                : "AC");
        bus.setTotalSeats(request.getTotalSeats());
        bus.setAvailableSeats(request.getTotalSeats());
        bus.setDepartureTime(request.getDepartureTime());
        bus.setArrivalTime(request.getArrivalTime());
        bus.setRoute(route);

        return busRepository.save(bus);
    }

    public List<BusSearchResponse> searchBuses(String source, String destination) {
        return busRepository
                .findByRouteSourceIgnoreCaseAndRouteDestinationIgnoreCase(source.trim(), destination.trim())
                .stream()
                .map(this::toSearchResponse)
                .toList();
    }

    public List<BusSearchResponse> getAllBuses() {
        return busRepository.findAll()
                .stream()
                .map(this::toSearchResponse)
                .toList();
    }

    public void deleteBus(Long id) {
        Bus bus = busRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bus not found with id: " + id));
        if (bookingRepository.existsByBusId(id)) {
            throw new IllegalArgumentException("Cannot delete coach with existing bookings");
        }
        busRepository.delete(bus);
    }

    public List<Integer> getBookedSeats(Long busId) {
        if (!busRepository.existsById(busId)) {
            throw new ResourceNotFoundException("Bus not found with id: " + busId);
        }
        return bookingRepository.findByBusIdAndStatus(busId, "CONFIRMED")
                .stream()
                .map(b -> b.getSeatNumber())
                .filter(Objects::nonNull)
                .distinct()
                .sorted()
                .toList();
    }

    private BusSearchResponse toSearchResponse(Bus bus) {
        return new BusSearchResponse(
                bus.getId(),
                bus.getRoute().getId(),
                bus.getBusNumber(),
                bus.getBusName(),
                bus.getBusType() != null ? bus.getBusType() : "AC",
                bus.getRoute().getSource(),
                bus.getRoute().getDestination(),
                bus.getDepartureTime(),
                bus.getArrivalTime(),
                bus.getTotalSeats(),
                bus.getAvailableSeats(),
                bus.getRoute().getFare()
        );
    }
}