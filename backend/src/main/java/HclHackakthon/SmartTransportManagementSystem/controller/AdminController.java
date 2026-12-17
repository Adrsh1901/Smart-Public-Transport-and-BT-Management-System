package HclHackakthon.SmartTransportManagementSystem.controller;

import HclHackakthon.SmartTransportManagementSystem.dto.AdminLoginRequest;
import HclHackakthon.SmartTransportManagementSystem.dto.AdminLoginResponse;
import HclHackakthon.SmartTransportManagementSystem.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    // 3. POST /api/admin/login
    @PostMapping("/login")
    public ResponseEntity<AdminLoginResponse> login(@RequestBody AdminLoginRequest request) {
        return ResponseEntity.ok(adminService.login(request));
    }
}