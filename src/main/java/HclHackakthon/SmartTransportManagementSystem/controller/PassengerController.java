package HclHackakthon.SmartTransportManagementSystem.controller;

import HclHackakthon.SmartTransportManagementSystem.dto.LoginRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.PassengerRequest;
import HclHackakthon.SmartTransportManagementSystem.entity.Passenger;
import HclHackakthon.SmartTransportManagementSystem.service.PassengerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/passengers")
public class PassengerController {

    private final PassengerService passengerService;

    public PassengerController(PassengerService passengerService) {
        this.passengerService = passengerService;
    }

    // 1. POST /api/passengers/register
    @PostMapping("/register")
    public ResponseEntity<Passenger> register(@RequestBody PassengerRequest request) {
        return ResponseEntity.ok(passengerService.register(request));
    }

    // 2. POST /api/passengers/login
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(passengerService.login(request));
    }
}