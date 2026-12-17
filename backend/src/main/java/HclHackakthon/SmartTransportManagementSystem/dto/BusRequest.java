package HclHackakthon.SmartTransportManagementSystem.dto;

import lombok.Data;

@Data
public class BusRequest {
    private String busNumber;
    private String busName;
    private String busType;
    private int totalSeats;
    private String departureTime;
    private String arrivalTime;
    private Long routeId;
}