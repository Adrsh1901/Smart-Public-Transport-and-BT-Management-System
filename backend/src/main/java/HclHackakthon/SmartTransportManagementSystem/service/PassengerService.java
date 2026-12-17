package HclHackakthon.SmartTransportManagementSystem.service;

import HclHackakthon.SmartTransportManagementSystem.dto.LoginRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.PassengerRequest;
import HclHackakthon.SmartTransportManagementSystem.entity.Passenger;
import HclHackakthon.SmartTransportManagementSystem.repository.PassengerRepository;
import HclHackakthon.SmartTransportManagementSystem.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class PassengerService {

    private final PassengerRepository passengerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public Passenger register(PassengerRequest request) {
        if (passengerRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email is already registered");
        }

        Passenger passenger = new Passenger();
        passenger.setName(request.getName());
        passenger.setEmail(request.getEmail());
        passenger.setPassword(passwordEncoder.encode(request.getPassword()));
        passenger.setPhone(request.getPhone());

        return passengerRepository.save(passenger);
    }

    public Map<String, Object> login(LoginRequest request) {
        Passenger passenger = passengerRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), passenger.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(passenger.getEmail(), "PASSENGER");
        return Map.of(
                "token", token,
                "role", "PASSENGER",
                "passengerId", passenger.getId(),
                "name", passenger.getName(),
                "email", passenger.getEmail(),
                "phone", passenger.getPhone() != null ? passenger.getPhone() : ""
        );
    }
}