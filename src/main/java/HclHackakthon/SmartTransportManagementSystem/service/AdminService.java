package HclHackakthon.SmartTransportManagementSystem.service;

import HclHackakthon.SmartTransportManagementSystem.dto.AdminLoginRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.AdminLoginResponse;
import HclHackakthon.SmartTransportManagementSystem.entity.Admin;
import HclHackakthon.SmartTransportManagementSystem.repository.AdminRepository;
import HclHackakthon.SmartTransportManagementSystem.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AdminLoginResponse login(AdminLoginRequest request) {
        Admin admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid admin email or password"));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new IllegalArgumentException("Invalid admin email or password");
        }

        String token = jwtUtil.generateToken(admin.getEmail(), "ADMIN");
        return new AdminLoginResponse(token, "ADMIN", admin.getEmail());
    }
}