package HclHackakthon.SmartTransportManagementSystem.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class BusSearchResponse {
    private Long busId;
    private Long routeId;
    private String busNumber;
    private String busName;
    private String busType;
    private String source;
    private String destination;
    private String departureTime;
    private String arrivalTime;
    private int totalSeats;
    private int availableSeats;
    private double fare;
}