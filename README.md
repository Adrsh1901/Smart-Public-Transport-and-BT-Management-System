# SmartBus — Smart Public Transport & Bus Ticket Management System

A full-stack intercity bus scheduling, seat reservation, and fleet operations platform built with **Spring Boot 4 (Java 21)**, **MySQL 8**, **React 19 (Vite)**, **Redux Toolkit**, and **Tailwind CSS 4**.

---

## 1. How to Run the Project

### Prerequisites
- **Java Development Kit (JDK) 21+**
- **Node.js 18+** (tested with Node `v24.8.0` and npm `11.6.0`)
- **MySQL 8.0** database (pre-configured in `backend/src/main/resources/application.properties`, or point to your own MySQL instance)
- Maven Wrapper (`mvnw.cmd` on Windows / `./mvnw` on macOS & Linux) is included in `backend/`

### Step 1: Run the Backend (Spring Boot API)
1. Open a terminal in the `backend` directory:
   ```powershell
   cd backend
   ```
2. *(Optional)* Review or update database, server port, and JWT settings in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://srv841.hstgr.io:3306/u646917265_bus_management?useSSL=true&allowPublicKeyRetrieval=true&serverTimezone=UTC
   spring.datasource.username=u646917265_bus_management
   spring.datasource.password=Busmanagement@123
   server.port=8080
   jwt.secret=MySuperSecretKeyForSmartTransportManagementSystem2026!
   jwt.expiration=86400000
   ```
3. Start the backend server:
   - **Windows (PowerShell / CMD):**
     ```powershell
     .\mvnw.cmd spring-boot:run
     ```
   - **macOS / Linux:**
     ```bash
     ./mvnw spring-boot:run
     ```
4. The API server starts at **`http://localhost:8080`**.
   - On startup, `DataSeeder` automatically creates the default admin account (`admin@hcl.com` / `admin123`) if not present, and seeds 4 sample routes & 5 coaches if the `routes` and `buses` tables are empty.

### Step 2: Run the Frontend (React + Vite)
1. Open a second terminal in the `frontend` directory:
   ```powershell
   cd frontend
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Verify `frontend/.env` points to your backend API:
   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   ```
4. Start the development server:
   ```powershell
   npm run dev
   ```
5. Open **`http://localhost:5173`** in your browser.

### Step 3: Build & Test Commands
- **Run Backend Tests:**
  ```powershell
  cd backend
  .\mvnw.cmd test
  ```
- **Build Frontend Production Bundle:**
  ```powershell
  cd frontend
  npm run build
  ```
- **Preview Frontend Production Bundle:**
  ```powershell
  cd frontend
  npm run preview
  ```

### Default Seeded Credentials
| Role | Email | Password | Portal URL |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@hcl.com` | `admin123` | `http://localhost:5173/admin` or `/login?mode=admin` |
| **Passenger** | Register via UI | Chosen passcode (min. 6 chars) | `http://localhost:5173/register` or `/login` |

---

## 2. Project Overview & Tech Stack

### Key Capabilities
- **Passenger Experience:**
  - Search intercity buses by origin and destination with **15-second live schedule sync**, quick corridor presets (`Bhopal → Indore`, `Indore → Ujjain`, `Bhopal → Jabalpur`, `Delhi → Jaipur`), AC/Non-AC filtering, and sorting by departure time, fare, or available seats.
  - Interactive **2+2 Coach Deck Seat Map** showing real-time occupied seats (`GET /api/buses/{id}/booked-seats`) with one-click **Auto Window** / **Auto Aisle** selection.
  - Instant booking confirmation modal with copyable reference IDs (`SB-XXXXXX`).
  - **My Journeys** (`/my-bookings`) personal ledger to filter confirmed/cancelled tickets, inspect total spend, and release seats (restoring coach inventory automatically).
- **Authentication & Role Separation:**
  - Stateless **JWT Bearer** authentication (`HS256`, 24-hour expiration) with BCrypt password hashing (`BCryptPasswordEncoder`).
  - Separate browser token storage (`smartbus_passenger_token` and `smartbus_admin_token`) so passenger and admin sessions never conflict.
- **Admin Dispatch Panel (`/admin` & `/admin/manage`):**
  - Protected behind `AdminAuthGate` (prompts for Admin login if not authenticated).
  - **Operations Dashboard (`/admin`):** Live KPI cards (total/confirmed/cancelled bookings, revenue, coaches, routes/users), searchable & sortable **Bookings Ledger** with admin cancellation, and searchable **Registered Passengers** directory.
  - **Routes & Fleet Dispatch (`/admin/manage`):** Two-step workflow to publish route corridors (`source`, `destination`, `distanceKm`, `fare`), register coaches assigned to a `routeId`, inspect live seat inventory, and delete unused routes or coaches.

### Tech Stack
| Layer | Technologies |
| :--- | :--- |
| **Backend** | Java 21, Spring Boot 4.2.0 (`spring-boot-starter-webmvc`, `data-jpa`, `security`, `devtools`), JJWT `0.12.6`, Lombok, MySQL Connector/J |
| **Database** | MySQL 8.0 (`spring.jpa.hibernate.ddl-auto=update`) |
| **Frontend** | React 19, Vite 6.2, Redux Toolkit 2.6, React Router DOM 7.4, Axios 1.8, Tailwind CSS 4.1, Lucide React, React Hot Toast |

---

## 3. Repository Structure

```text
Smart-Public-Transport-and-BT-Management-System/
├── README.md                          # Combined project documentation (this file)
├── backend/
│   ├── pom.xml                        # Maven dependencies & Spring Boot parent (4.2.0)
│   ├── mvnw / mvnw.cmd                # Maven wrapper scripts
│   ├── Documentation.md               # Original backend API reference
│   └── src/
│       ├── main/resources/application.properties
│       └── main/java/HclHackakthon/SmartTransportManagementSystem/
│           ├── SmartTransportManagementSystemApplication.java
│           ├── config/
│           │   ├── CorsConfig.java        # CORS rules for localhost dev origins
│           │   ├── DataSeeder.java        # Seeds default admin + initial routes & buses
│           │   └── SecurityConfig.java    # Stateless JWT security & role rules
│           ├── controller/
│           │   ├── AdminController.java
│           │   ├── BookingController.java
│           │   ├── BusController.java
│           │   ├── PassengerController.java
│           │   └── RouteController.java
│           ├── dto/                       # Request & response DTOs
│           ├── entity/                    # JPA entities (Admin, Passenger, Route, Bus, Booking)
│           ├── exception/                 # GlobalExceptionHandler & ResourceNotFoundException
│           ├── repository/                # Spring Data JPA repositories
│           ├── security/                  # JwtUtil & JwtAuthenticationFilter
│           └── service/                   # Business logic services
└── frontend/
    ├── .env                           # VITE_API_BASE_URL=http://localhost:8080/api
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx                    # Router layout, Toaster, Navbar, Footer
        ├── api/                       # Axios client & domain API modules
        ├── components/                # Navbar, BusCard, SeatBookingModal, ConfirmationModal, AdminAuthGate, ui/
        ├── pages/                     # HomePage, LoginPage, RegisterPage, MyBookingsPage, AdminDashboardPage, AdminManagePage
        ├── store/                     # Redux store & slices (passenger, admin, bus, route, booking)
        └── utils/formatters.js        # Time/date/duration formatting & booking normalization
```

---

## 4. Database Schema & Entities

The JPA layer maps five tables in MySQL (`u646917265_bus_management`):

1. **`admins`** (`Admin.java`)
   - `id` (`BIGINT`, PK, auto-increment)
   - `email` (`VARCHAR`, unique, not null)
   - `password` (`VARCHAR`, BCrypt hash, `@JsonIgnore` in API responses)
2. **`passengers`** (`Passenger.java`)
   - `id` (`BIGINT`, PK, auto-increment)
   - `name` (`VARCHAR`, not null)
   - `email` (`VARCHAR`, unique, not null)
   - `password` (`VARCHAR`, BCrypt hash, `@JsonIgnore` in API responses)
   - `phone` (`VARCHAR`)
3. **`routes`** (`Route.java`)
   - `id` (`BIGINT`, PK, auto-increment)
   - `source` (`VARCHAR`, not null)
   - `destination` (`VARCHAR`, not null)
   - `distance_km` (`DOUBLE`)
   - `fare` (`DOUBLE`, not null)
4. **`buses`** (`Bus.java`)
   - `id` (`BIGINT`, PK, auto-increment)
   - `bus_number` (`VARCHAR`, unique, not null)
   - `bus_name` (`VARCHAR`)
   - `bus_type` (`VARCHAR`, e.g., `AC` or `NON_AC`)
   - `total_seats` (`INT`)
   - `available_seats` (`INT`)
   - `departure_time` (`VARCHAR`)
   - `arrival_time` (`VARCHAR`)
   - `route_id` (`BIGINT`, FK → `routes.id`, not null)
5. **`bookings`** (`Booking.java`)
   - `id` (`BIGINT`, PK, auto-increment)
   - `passenger_id` (`BIGINT`, FK → `passengers.id`, not null)
   - `bus_id` (`BIGINT`, FK → `buses.id`, not null)
   - `seats_booked` (`INT`)
   - `seat_number` (`INT`, nullable)
   - `confirmation_id` (`VARCHAR`, e.g., `SB-A1B2C3`)
   - `total_fare` (`DOUBLE`)
   - `booking_time` (`DATETIME`)
   - `status` (`VARCHAR`: `CONFIRMED` or `CANCELLED`)

---

## 5. Frontend Routes & State Architecture

### Pages & Routes
| Path | Component | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `HomePage` | Public | Search routes, browse all coaches, filter/sort, open seat map & book |
| `/login` | `LoginPage` | Public | Dual-tab login for **Passenger** and **Admin** (`?mode=admin` supported) |
| `/register` | `RegisterPage` | Public | Passenger Pass registration with live digital pass preview |
| `/my-bookings` | `MyBookingsPage` | Passenger | View personal bookings, copy boarding reference, release/cancel seats |
| `/admin` | `AdminDashboardPage` | Admin (`AdminAuthGate`) | KPI summary, full bookings ledger, cancellation, passenger directory |
| `/admin/manage` | `AdminManagePage` | Admin (`AdminAuthGate`) | Create/delete routes, register/remove coaches, view live fleet table |

### Redux Store (`frontend/src/store/store.js`)
- `passenger`: `registerPassengerThunk`, `loginPassengerThunk`, `logoutPassenger` (persists `smartbus_passenger` & `smartbus_passenger_token`)
- `admin`: `loginAdminThunk`, `fetchAdminStatsThunk`, `fetchAdminPassengersThunk`, `logoutAdmin` (persists `smartbus_admin` & `smartbus_admin_token`)
- `bus`: `fetchAllBusesThunk`, `searchBusesThunk`, `fetchBookedSeatsThunk`, `addBusThunk`, `deleteBusThunk`
- `route`: `fetchAllRoutesThunk`, `addRouteThunk`, `deleteRouteThunk`
- `booking`: `createBookingThunk`, `cancelBookingThunk`, `fetchMyBookingsThunk`, `fetchAllBookingsThunk`

---

## 6. REST API Reference

**Base URL:** `http://localhost:8080/api`  
**Protected Header:** `Authorization: Bearer <jwt_token>`

### Authentication
| Method | Endpoint | Access | Request Body | Response Summary |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/passengers/register` | Public | `{ name, email, password, phone }` | `{ success, message, data: { passengerId, name, email, phone }, token }` |
| `POST` | `/passengers/login` | Public | `{ email, password }` | `{ token, role: "PASSENGER", passengerId, name, email, phone }` |
| `POST` | `/admin/login` | Public | `{ email, password }` | `{ token, role: "ADMIN", email }` |

### Routes
| Method | Endpoint | Access | Request / Params | Response Summary |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/routes` | Public | — | Array of `Route` objects |
| `POST` | `/routes` | `ADMIN` | `{ source, destination, distanceKm, fare }` | Created `Route` object |
| `DELETE` | `/routes/{id}` | `ADMIN` | Path: `id` | `{ message: "Route deleted successfully" }` |

### Buses (Coaches)
| Method | Endpoint | Access | Request / Params | Response Summary |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/buses` | Public | — | Array of `BusSearchResponse` |
| `GET` | `/buses/search` | Public | Query: `source`, `destination` | Matching `BusSearchResponse[]` (`busId`, `routeId`, `busNumber`, `busName`, `busType`, `source`, `destination`, `departureTime`, `arrivalTime`, `totalSeats`, `availableSeats`, `fare`) |
| `GET` | `/buses/{id}/booked-seats` | Public | Path: `id` | Array of occupied seat integers for `CONFIRMED` bookings |
| `POST` | `/buses` | `ADMIN` | `{ busNumber, busName, busType, totalSeats, departureTime, arrivalTime, routeId }` | Created `Bus` object |
| `DELETE` | `/buses/{id}` | `ADMIN` | Path: `id` | `{ message: "Coach deleted successfully" }` |

### Bookings
| Method | Endpoint | Access | Request / Params | Response Summary |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/bookings` | `PASSENGER`, `ADMIN` | `{ passengerId, busId, seatsBooked, seatNumber }` | Created `Booking` with `confirmationId`, `totalFare`, `status: "CONFIRMED"` |
| `GET` | `/bookings/my` | `PASSENGER`, `ADMIN` | — (uses JWT subject email) | Current passenger's `Booking[]` |
| `GET` | `/bookings/passenger/{passengerId}` | `PASSENGER` (owner), `ADMIN` | Path: `passengerId` | Passenger's `Booking[]` |
| `GET` | `/bookings` | `ADMIN` | — | All `Booking[]` across system |
| `GET` | `/bookings/{id}` | `PASSENGER` (owner), `ADMIN` | Path: `id` | Matching `Booking` |
| `DELETE` | `/bookings/{id}` | `PASSENGER` (owner), `ADMIN` | Path: `id` | `{ message: "Booking cancelled and seats restored", data: Booking, availableSeats }` |

### Admin Operations
| Method | Endpoint | Access | Response Summary |
| :--- | :--- | :--- | :--- |
| `GET` | `/admin/stats` | `ADMIN` | `{ totalRoutes, totalBuses, totalPassengers, totalBookings, confirmedBookings, cancelledBookings, totalRevenue }` |
| `GET` | `/admin/passengers` | `ADMIN` | Array of registered `Passenger` records (passwords omitted) |

### Error Format
Errors from `GlobalExceptionHandler` and `SecurityConfig` return structured JSON with `{ status, error, message }` (`400`, `401`, `403`, `404`, `500`).
