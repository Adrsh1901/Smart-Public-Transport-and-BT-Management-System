package HclHackakthon.SmartTransportManagementSystem.controller;

import HclHackakthon.SmartTransportManagementSystem.dto.BusRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.BusSearchResponse;
import HclHackakthon.SmartTransportManagementSystem.entity.Bus;
import HclHackakthon.SmartTransportManagementSystem.service.BusService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/buses")
@RequiredArgsConstructor
public class BusController {

    private final BusService busService;

    // 4. POST /api/buses
    @PostMapping
    public ResponseEntity<Bus> addBus(@RequestBody BusRequest request) {
        return ResponseEntity.ok(busService.addBus(request));
    }

    // 6. GET /api/buses/search?source=Bhopal&destination=Indore
    @GetMapping("/search")
    public ResponseEntity<List<BusSearchResponse>> searchBuses(
            @RequestParam String source,
            @RequestParam String destination) {
        return ResponseEntity.ok(busService.searchBuses(source, destination));
    }
}