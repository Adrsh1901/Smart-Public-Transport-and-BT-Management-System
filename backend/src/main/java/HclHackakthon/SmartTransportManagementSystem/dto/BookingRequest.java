package HclHackakthon.SmartTransportManagementSystem.dto;

import lombok.Data;

@Data
public class BookingRequest {
    private Long passengerId;
    private Long busId;
    private int seatsBooked;
    private Integer seatNumber;
}