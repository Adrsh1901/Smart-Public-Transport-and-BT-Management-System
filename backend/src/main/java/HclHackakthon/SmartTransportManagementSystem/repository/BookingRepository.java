package HclHackakthon.SmartTransportManagementSystem.repository;

import HclHackakthon.SmartTransportManagementSystem.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByPassengerId(Long passengerId);
}