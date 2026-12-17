package HclHackakthon.SmartTransportManagementSystem.controller;

import HclHackakthon.SmartTransportManagementSystem.dto.LoginRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.PassengerRequest;
import HclHackakthon.SmartTransportManagementSystem.entity.Passenger;
import HclHackakthon.SmartTransportManagementSystem.security.JwtUtil;
import HclHackakthon.SmartTransportManagementSystem.service.PassengerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/passengers")
public class PassengerController {

    private final PassengerService passengerService;
    private final JwtUtil jwtUtil;

    public PassengerController(PassengerService passengerService, JwtUtil jwtUtil) {
        this.passengerService = passengerService;
        this.jwtUtil = jwtUtil;
    }

    // 1. POST /api/passengers/register
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody PassengerRequest request) {
        Passenger passenger = passengerService.register(request);
        Map<String, Object> data = Map.of(
                "passengerId", passenger.getId(),
                "name", passenger.getName(),
                "email", passenger.getEmail(),
                "phone", passenger.getPhone() != null ? passenger.getPhone() : ""
        );
        String token = jwtUtil.generateToken(passenger.getEmail(), "PASSENGER");
        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Passenger registered successfully",
                "data", data,
                "token", token
        ));
    }

    // 2. POST /api/passengers/login
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(passengerService.login(request));
    }
}