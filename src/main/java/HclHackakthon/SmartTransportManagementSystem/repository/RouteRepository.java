package HclHackakthon.SmartTransportManagementSystem.repository;

import HclHackakthon.SmartTransportManagementSystem.entity.Route;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RouteRepository extends JpaRepository<Route, Long> {
}