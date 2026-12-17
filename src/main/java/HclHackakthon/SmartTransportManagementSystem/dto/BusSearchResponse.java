package HclHackakthon.SmartTransportManagementSystem.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class BusSearchResponse {
    private Long busId;
    private String busNumber;
    private String busName;
    private String source;
    private String destination;
    private String departureTime;
    private int availableSeats;
    private double fare;
}