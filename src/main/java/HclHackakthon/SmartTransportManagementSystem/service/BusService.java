package HclHackakthon.SmartTransportManagementSystem.service;

import HclHackakthon.SmartTransportManagementSystem.dto.BusRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.BusSearchResponse;
import HclHackakthon.SmartTransportManagementSystem.entity.Bus;
import HclHackakthon.SmartTransportManagementSystem.entity.Route;
import HclHackakthon.SmartTransportManagementSystem.exception.ResourceNotFoundException;
import HclHackakthon.SmartTransportManagementSystem.repository.BusRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.RouteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BusService {

    private final BusRepository busRepository;
    private final RouteRepository routeRepository;

    public Bus addBus(BusRequest request) {
        if (busRepository.existsByBusNumber(request.getBusNumber())) {
            throw new IllegalArgumentException("Bus number already exists");
        }

        Route route = routeRepository.findById(request.getRouteId())
                .orElseThrow(() -> new ResourceNotFoundException("Route not found with id: " + request.getRouteId()));

        Bus bus = new Bus();
        bus.setBusNumber(request.getBusNumber());
        bus.setBusName(request.getBusName());
        bus.setTotalSeats(request.getTotalSeats());
        bus.setAvailableSeats(request.getTotalSeats());
        bus.setDepartureTime(request.getDepartureTime());
        bus.setRoute(route);

        return busRepository.save(bus);
    }

    public List<BusSearchResponse> searchBuses(String source, String destination) {
        return busRepository
                .findByRouteSourceIgnoreCaseAndRouteDestinationIgnoreCase(source, destination)
                .stream()
                .map(bus -> new BusSearchResponse(
                        bus.getId(),
                        bus.getBusNumber(),
                        bus.getBusName(),
                        bus.getRoute().getSource(),
                        bus.getRoute().getDestination(),
                        bus.getDepartureTime(),
                        bus.getAvailableSeats(),
                        bus.getRoute().getFare()
                ))
                .toList();
    }
}