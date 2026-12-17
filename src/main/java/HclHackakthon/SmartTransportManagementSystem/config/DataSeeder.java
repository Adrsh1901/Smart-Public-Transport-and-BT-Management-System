package HclHackakthon.SmartTransportManagementSystem.config;

import HclHackakthon.SmartTransportManagementSystem.entity.Admin;
import HclHackakthon.SmartTransportManagementSystem.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (adminRepository.findByEmail("admin@hcl.com").isEmpty()) {
            Admin admin = new Admin();
            admin.setEmail("admin@hcl.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            adminRepository.save(admin);
        }
    }
}