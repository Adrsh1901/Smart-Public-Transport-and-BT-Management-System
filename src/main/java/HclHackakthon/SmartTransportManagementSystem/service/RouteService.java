package HclHackakthon.SmartTransportManagementSystem.service;

import HclHackakthon.SmartTransportManagementSystem.entity.Route;
import HclHackakthon.SmartTransportManagementSystem.repository.RouteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class RouteService {

    private final RouteRepository routeRepository;

    public Route addRoute(Route route) {
        return routeRepository.save(route);
    }
}