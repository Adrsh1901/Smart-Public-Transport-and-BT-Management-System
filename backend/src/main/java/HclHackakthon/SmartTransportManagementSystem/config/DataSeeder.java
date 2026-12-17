package HclHackakthon.SmartTransportManagementSystem.config;

import HclHackakthon.SmartTransportManagementSystem.entity.Admin;
import HclHackakthon.SmartTransportManagementSystem.entity.Bus;
import HclHackakthon.SmartTransportManagementSystem.entity.Route;
import HclHackakthon.SmartTransportManagementSystem.repository.AdminRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.BusRepository;
import HclHackakthon.SmartTransportManagementSystem.repository.RouteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final RouteRepository routeRepository;
    private final BusRepository busRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (adminRepository.findByEmail("admin@hcl.com").isEmpty()) {
            Admin admin = new Admin();
            admin.setEmail("admin@hcl.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            adminRepository.save(admin);
        }

        if (routeRepository.count() == 0 && busRepository.count() == 0) {
            Route r1 = routeRepository.save(new Route(null, "Bhopal", "Indore", 195.0, 350.0));
            Route r2 = routeRepository.save(new Route(null, "Indore", "Ujjain", 56.0, 150.0));
            Route r3 = routeRepository.save(new Route(null, "Bhopal", "Jabalpur", 320.0, 550.0));
            Route r4 = routeRepository.save(new Route(null, "Delhi", "Jaipur", 280.0, 650.0));

            busRepository.saveAll(List.of(
                    new Bus(null, "MP04-AB-1234", "Malwa Express AC", "AC", 40, 40, "07:30 AM", "11:00 AM", r1),
                    new Bus(null, "MP04-CD-5678", "Narmada Intercity", "NON_AC", 40, 40, "02:15 PM", "06:00 PM", r1),
                    new Bus(null, "MP09-EF-9012", "Mahakal Shuttle", "AC", 36, 36, "09:00 AM", "10:30 AM", r2),
                    new Bus(null, "MP20-GH-3456", "Marble City Coach", "AC", 40, 40, "06:00 AM", "12:15 PM", r3),
                    new Bus(null, "DL01-JK-7890", "Pink City Superfast", "AC", 44, 44, "08:00 AM", "01:30 PM", r4)
            ));
        }
    }
}