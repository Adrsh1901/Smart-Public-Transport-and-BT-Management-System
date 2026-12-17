package HclHackakthon.SmartTransportManagementSystem.controller;

import HclHackakthon.SmartTransportManagementSystem.dto.BusRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.BusSearchResponse;
import HclHackakthon.SmartTransportManagementSystem.entity.Bus;
import HclHackakthon.SmartTransportManagementSystem.service.BusService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/buses")
@RequiredArgsConstructor
public class BusController {

    private final BusService busService;

    // POST /api/buses
    @PostMapping
    public ResponseEntity<Bus> addBus(@RequestBody BusRequest request) {
        return ResponseEntity.ok(busService.addBus(request));
    }

    // GET /api/buses
    @GetMapping
    public ResponseEntity<List<BusSearchResponse>> getAllBuses() {
        return ResponseEntity.ok(busService.getAllBuses());
    }

    // GET /api/buses/search?source=Bhopal&destination=Indore
    @GetMapping("/search")
    public ResponseEntity<List<BusSearchResponse>> searchBuses(
            @RequestParam String source,
            @RequestParam String destination) {
        return ResponseEntity.ok(busService.searchBuses(source, destination));
    }

    // GET /api/buses/{id}/booked-seats
    @GetMapping("/{id}/booked-seats")
    public ResponseEntity<List<Integer>> getBookedSeats(@PathVariable Long id) {
        return ResponseEntity.ok(busService.getBookedSeats(id));
    }

    // DELETE /api/buses/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteBus(@PathVariable Long id) {
        busService.deleteBus(id);
        return ResponseEntity.ok(Map.of("message", "Coach deleted successfully"));
    }
}