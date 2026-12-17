package HclHackakthon.SmartTransportManagementSystem.service;

import HclHackakthon.SmartTransportManagementSystem.entity.Route;
import HclHackakthon.SmartTransportManagementSystem.exception.ResourceNotFoundException;
import HclHackakthon.SmartTransportManagementSystem.repository.BusRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.RouteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RouteService {

    private final RouteRepository routeRepository;
    private final BusRepository busRepository;

    public Route addRoute(Route route) {
        if (route.getSource() == null || route.getSource().isBlank() ||
                route.getDestination() == null || route.getDestination().isBlank()) {
            throw new IllegalArgumentException("Source and destination are required");
        }
        if (route.getFare() <= 0) {
            throw new IllegalArgumentException("Fare must be greater than 0");
        }
        return routeRepository.save(route);
    }

    public List<Route> getAllRoutes() {
        return routeRepository.findAll();
    }

    public void deleteRoute(Long id) {
        Route route = routeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Route not found with id: " + id));
        if (busRepository.existsByRouteId(id)) {
            throw new IllegalArgumentException("Cannot delete route while coaches are assigned to it");
        }
        routeRepository.delete(route);
    }
}