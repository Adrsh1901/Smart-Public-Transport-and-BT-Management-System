package HclHackakthon.SmartTransportManagementSystem.repository;

import HclHackakthon.SmartTransportManagementSystem.entity.Bus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BusRepository extends JpaRepository<Bus, Long> {
    List<Bus> findByRouteSourceIgnoreCaseAndRouteDestinationIgnoreCase(String source, String destination);
    boolean existsByBusNumber(String busNumber);
    boolean existsByRouteId(Long routeId);
}