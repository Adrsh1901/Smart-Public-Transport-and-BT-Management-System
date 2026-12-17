package HclHackakthon.SmartTransportManagementSystem.repository;

import HclHackakthon.SmartTransportManagementSystem.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByPassengerId(Long passengerId);
    List<Booking> findByBusIdAndStatus(Long busId, String status);
    boolean existsByBusIdAndSeatNumberAndStatus(Long busId, Integer seatNumber, String status);
    boolean existsByBusId(Long busId);
}