package HclHackakthon.SmartTransportManagementSystem.dto;

import lombok.Data;

@Data
public class PassengerRequest {
    private String name;
    private String email;
    private String password;
    private String phone;
}