package HclHackakthon.SmartTransportManagementSystem.dto;

import lombok.Data;

@Data
public class BusRequest {
    private String busNumber;
    private String busName;
    private int totalSeats;
    private String departureTime;
    private Long routeId;
}