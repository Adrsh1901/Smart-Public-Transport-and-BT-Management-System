# SmartTransportManagementSystem — API Documentation

**Base URL:** `http://localhost:8080`

## Authentication Overview
This project uses **JWT Bearer Token** authentication.
* After calling `/api/passengers/login` or `/api/admin/login`, copy the returned `token`.
* For protected endpoints, include the header:
  ```http
  Authorization: Bearer <your_jwt_token>
  ```
* **Roles:**
  * `Public` — No token required
  * `PASSENGER` — Requires passenger (or admin) JWT token
  * `ADMIN` — Requires admin JWT token

*(Default seeded admin credentials if using `DataSeeder`: `admin@hcl.com` / `admin123`)*

---

## 1. Register a Passenger
* **Method:** `POST`
* **Endpoint:** `/api/passengers/register`
* **Access:** Public

### Request Body
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

### Sample Response (`200 OK`)
```json
{
  "id": 1,
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "$2a$10$hashedPassword...",
  "phone": "9876543210"
}
```

---

## 2. Passenger Login
* **Method:** `POST`
* **Endpoint:** `/api/passengers/login`
* **Access:** Public

### Request Body
```json
{
  "email": "rahul@example.com",
  "password": "password123"
}
```

### Sample Response (`200 OK`)
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "role": "PASSENGER",
  "passengerId": 1,
  "email": "rahul@example.com"
}
```

---

## 3. Admin Login
* **Method:** `POST`
* **Endpoint:** `/api/admin/login`
* **Access:** Public

### Request Body
```json
{
  "email": "admin@hcl.com",
  "password": "admin123"
}
```

### Sample Response (`200 OK`)
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "role": "ADMIN",
  "email": "admin@hcl.com"
}
```

---

## 4. Admin Adds a New Route
* **Method:** `POST`
* **Endpoint:** `/api/routes`
* **Access:** `ADMIN` (Bearer Token required)

### Request Body
```json
{
  "source": "Bhopal",
  "destination": "Indore",
  "distanceKm": 195.0,
  "fare": 350.0
}
```

### Sample Response (`200 OK`)
```json
{
  "id": 1,
  "source": "Bhopal",
  "destination": "Indore",
  "distanceKm": 195.0,
  "fare": 350.0
}
```

---

## 5. Admin Adds a New Bus
* **Method:** `POST`
* **Endpoint:** `/api/buses`
* **Access:** `ADMIN` (Bearer Token required)

### Request Body
```json
{
  "busNumber": "MP04-AB-1234",
  "busName": "Bhopal Express",
  "totalSeats": 40,
  "departureTime": "08:30 AM",
  "routeId": 1
}
```

### Sample Response (`200 OK`)
```json
{
  "id": 1,
  "busNumber": "MP04-AB-1234",
  "busName": "Bhopal Express",
  "totalSeats": 40,
  "availableSeats": 40,
  "departureTime": "08:30 AM",
  "route": {
    "id": 1,
    "source": "Bhopal",
    "destination": "Indore",
    "distanceKm": 195.0,
    "fare": 350.0
  }
}
```

---

## 6. Search Buses by Source and Destination
* **Method:** `GET`
* **Endpoint:** `/api/buses/search?source=Bhopal&destination=Indore`
* **Access:** Public

### Query Parameters
| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `source` | `String` | Yes | Starting city (case-insensitive) |
| `destination` | `String` | Yes | Destination city (case-insensitive) |

### Request Body
*None*

### Sample Response (`200 OK`)
```json
[
  {
    "busId": 1,
    "busNumber": "MP04-AB-1234",
    "busName": "Bhopal Express",
    "source": "Bhopal",
    "destination": "Indore",
    "departureTime": "08:30 AM",
    "availableSeats": 40,
    "fare": 350.0
  }
]
```

---

## 7. Book Bus Seats
* **Method:** `POST`
* **Endpoint:** `/api/bookings`
* **Access:** `PASSENGER` or `ADMIN` (Bearer Token required)

### Request Body
```json
{
  "passengerId": 1,
  "busId": 1,
  "seatsBooked": 2
}
```

### Sample Response (`200 OK`)
```json
{
  "id": 1,
  "passenger": {
    "id": 1,
    "name": "Rahul Sharma",
    "email": "rahul@example.com",
    "phone": "9876543210"
  },
  "bus": {
    "id": 1,
    "busNumber": "MP04-AB-1234",
    "busName": "Bhopal Express",
    "totalSeats": 40,
    "availableSeats": 38,
    "departureTime": "08:30 AM",
    "route": {
      "id": 1,
      "source": "Bhopal",
      "destination": "Indore",
      "distanceKm": 195.0,
      "fare": 350.0
    }
  },
  "seatsBooked": 2,
  "totalFare": 700.0,
  "bookingTime": "2026-12-17T13:05:00",
  "status": "CONFIRMED"
}
```

---

## 8. Cancel a Booking
* **Method:** `DELETE`
* **Endpoint:** `/api/bookings/{id}`
* **Access:** `PASSENGER` or `ADMIN` (Bearer Token required)

### Path Parameter
| Parameter | Type | Description |
| :--- | :--- | :--- |
| `id` | `Long` | Booking ID to cancel |

### Request Body
*None*

### Sample Response (`200 OK`)
```text
Booking cancelled and seats restored
```

---

## 9. Admin Views All Bookings
* **Method:** `GET`
* **Endpoint:** `/api/bookings`
* **Access:** `ADMIN` (Bearer Token required)

### Request Body
*None*

### Sample Response (`200 OK`)
Returns a JSON array of all `Booking` objects.

---

## 10. View Booking Details
* **Method:** `GET`
* **Endpoint:** `/api/bookings/{id}`
* **Access:** `PASSENGER` or `ADMIN` (Bearer Token required)

### Path Parameter
| Parameter | Type | Description |
| :--- | :--- | :--- |
| `id` | `Long` | Booking ID to retrieve |

### Request Body
*None*

### Sample Response (`200 OK`)
Returns the matching `Booking` object.

---

## Quick Summary Table

| No. | Method | Endpoint | Auth Role |
| :---: | :--- | :--- | :--- |
| 1 | `POST` | `/api/passengers/register` | Public |
| 2 | `POST` | `/api/passengers/login` | Public |
| 3 | `POST` | `/api/admin/login` | Public |
| 4 | `POST` | `/api/routes` | `ADMIN` |
| 5 | `POST` | `/api/buses` | `ADMIN` |
| 6 | `GET` | `/api/buses/search` | Public |
| 7 | `POST` | `/api/bookings` | `PASSENGER`, `ADMIN` |
| 8 | `DELETE` | `/api/bookings/{id}` | `PASSENGER`, `ADMIN` |
| 9 | `GET` | `/api/bookings` | `ADMIN` |
| 10 | `GET` | `/api/bookings/{id}` | `PASSENGER`, `ADMIN` |