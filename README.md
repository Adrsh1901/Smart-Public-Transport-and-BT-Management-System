# 🚌 Smart Public Transport and Bus Ticket Booking Management System

A full-stack Smart Public Transport and Bus Ticket Booking Management System that allows passengers to search for buses, book seats and manage their bookings, while administrators can manage buses, routes and booking records.

The application provides separate Passenger and Admin interfaces with JWT-based authentication and REST API communication.

---

## 📌 Table of Contents

1. Project Overview
2. Key Features
3. System Architecture
4. Architectural Layers
5. Technology Stack
6. Project Folder Structure
7. Application Modules
8. Application Workflows
9. Backend API Documentation
10. Authentication and Authorization
11. Database Design
12. Installation and Setup
13. API Testing
14. Future Enhancements
15. Contributors

---

## 1. Project Overview

The Smart Public Transport and Bus Ticket Booking Management System is designed to simplify bus ticket booking and transport administration.

It provides two major interfaces:

**Passenger Module**
- Passenger registration and login.
- Search buses by source and destination.
- View bus details and available seats.
- Book bus seats.
- View booking details.
- Cancel bookings.

**Admin Module**
- Admin login.
- Admin dashboard.
- Add and manage bus routes.
- Add and manage buses.
- View all passenger bookings.
- Manage transport-related information.

The system follows a layered client-server architecture, separating user interaction, API communication, business logic, data access and database operations.

---

## 2. Key Features

### Passenger Features
- User registration.
- Secure JWT-based login.
- Search buses using source and destination.
- View available buses and fares.
- Check available seats.
- Book multiple seats.
- View booking confirmation.
- Retrieve booking details.
- Cancel bookings.

### Admin Features
- Secure administrator login.
- Dashboard interface.
- Add new routes.
- Add new buses.
- Manage transport information.
- View all bookings.
- Access administrative operations.

### Technical Features
- React-based user interface.
- Modular frontend architecture.
- RESTful API integration.
- Axios-based HTTP communication.
- JWT Bearer Token authentication.
- Role-based access control.
- Centralized state management using Redux Toolkit.
- Responsive UI using Tailwind CSS.

---

## 3. System Architecture

The project follows a **Layered Client-Server Architecture**.

The architecture separates the system into different layers, where each layer has a specific responsibility.

### Overall Architecture Diagram

```mermaid
flowchart TB
    U["Users"]

    subgraph L1["Layer 1: Presentation Layer"]
        P["Passenger Frontend"]
        A["Admin Frontend"]
    end

    subgraph L2["Layer 2: Routing and State Management"]
        R["React Router"]
        S["Redux Toolkit"]
    end

    subgraph L3["Layer 3: API Communication Layer"]
        AX["Axios Client"]
        API["Bus API | Booking API | Passenger API | Route API"]
    end

    subgraph L4["Layer 4: Backend Application Layer"]
        AUTH["Authentication and Authorization"]
        PM["Passenger Management"]
        BM["Bus Management"]
        RM["Route Management"]
        BKM["Booking Management"]
        AM["Admin Management"]
    end

    subgraph L5["Layer 5: Data Access Layer"]
        DAL["Models / Repositories / Database Queries"]
    end

    subgraph L6["Layer 6: Database Layer"]
        DB[("Passengers | Buses | Routes | Bookings")]
    end

    U --> P
    U --> A

    P --> R
    A --> R
    R --> S

    S --> API
    API --> AX

    AX <-->|HTTP Requests and JSON Responses| AUTH
    AX <-->|HTTP Requests and JSON Responses| PM
    AX <-->|HTTP Requests and JSON Responses| BM
    AX <-->|HTTP Requests and JSON Responses| RM
    AX <-->|HTTP Requests and JSON Responses| BKM
    AX <-->|HTTP Requests and JSON Responses| AM

    AUTH --> DAL
    PM --> DAL
    BM --> DAL
    RM --> DAL
    BKM --> DAL
    AM --> DAL

    DAL <--> DB
```

### Architectural Layers Explained

#### Layer 1: Presentation Layer

This is the user interface layer.

It contains two separate interfaces:

**Passenger Frontend**
- Registration.
- Bus search.
- Seat selection.
- Ticket booking.
- Booking history.

**Admin Frontend**
- Admin login.
- Dashboard.
- Bus management.
- Route management.
- Booking management.

Technologies:
- React.js
- JSX
- Tailwind CSS

#### Layer 2: Routing and State Management Layer

Responsible for application navigation and shared state management.

**React Router**
- Handles navigation between application pages.
- Provides route-based rendering.
- Supports protected routes when configured.

**Redux Toolkit**
- Manages centralized application state.
- Shares data between components.
- Reduces unnecessary prop drilling.

#### Layer 3: API Communication Layer

Connects the frontend with the backend.

Main files:
- axiosClient.js
- endpoints.js
- busApi.js
- bookingApi.js
- passengerApi.js
- routeApi.js
- index.js

Responsibilities:
- Send HTTP requests.
- Receive API responses.
- Handle API communication.
- Maintain common Axios configuration.
- Organize API operations by functionality.

HTTP methods used:
- GET
- POST
- PUT
- PATCH
- DELETE

#### Layer 4: Backend Application Layer

Responsible for processing requests and executing business logic.

Main logical modules:
- Authentication and Authorization.
- Passenger Management.
- Bus Management.
- Route Management.
- Booking Management.
- Admin Management.

Responsibilities:
- Validate incoming requests.
- Authenticate users.
- Check authorization and roles.
- Process bookings.
- Check seat availability.
- Calculate booking fares.
- Handle cancellations.

#### Layer 5: Data Access Layer

Responsible for communicating between backend business logic and the database.

Responsibilities:
- Retrieve records.
- Insert records.
- Update records.
- Delete records.
- Execute database queries.

#### Layer 6: Database Layer

Stores the application's persistent information.

Main data entities:
- Passengers.
- Buses.
- Routes.
- Bookings.

#### Cross-Cutting Services

These services support the entire architecture:
- Security.
- Error handling.
- Logging.
- Configuration.
- Monitoring.
- Notifications.

---

## 4. Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js |
| Programming Language | JavaScript |
| UI Structure | JSX |
| Styling | Tailwind CSS |
| HTTP Client | Axios |
| Routing | React Router |
| State Management | Redux Toolkit |
| Backend API | RESTful APIs |
| Authentication | JWT |
| Authorization | Role-Based Access Control |
| Data Exchange | JSON |
| Backend Port | 8080 |

*The specific backend framework and database technology should be documented according to the actual backend implementation.*

---

## 5. Project Folder Structure

### Frontend Structure

```text
frontend/
│
├── src/
│   │
│   ├── api/
│   │   ├── axiosClient.js
│   │   ├── bookingApi.js
│   │   ├── busApi.js
│   │   ├── endpoints.js
│   │   ├── index.js
│   │   ├── passengerApi.js
│   │   └── routeApi.js
│   │
│   ├── components/
│   │   └── ui/
│   │       ├── BusCard.jsx
│   │       ├── ConfirmationModal.jsx
│   │       ├── Navbar.jsx
│   │       └── SeatBookingModal.jsx
│   │
│   ├── pages/
│   │   ├── AdminDashboardPage.jsx
│   │   ├── AdminManagePage.jsx
│   │   ├── HomePage.jsx
│   │   ├── MyBookingsPage.jsx
│   │   └── RegisterPage.jsx
│   │
│   ├── store/
│   │   ├── slices/
│   │   └── store.js
│   │
│   ├── utils/
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env
└── .gitignore
```

### Folder Responsibilities

| Folder/File | Responsibility |
|---|---|
| api/ | Backend API communication |
| components/ | Reusable UI components |
| pages/ | Main application screens |
| store/ | Redux state management |
| utils/ | Shared utility functions |
| App.jsx | Main application component |
| main.jsx | React application entry point |
| index.css | Global styles |
| .env | Environment configuration |

### Important API Files

| File | Purpose |
|---|---|
| axiosClient.js | Common Axios instance |
| endpoints.js | API endpoint definitions |
| busApi.js | Bus-related requests |
| bookingApi.js | Booking-related requests |
| passengerApi.js | Passenger-related requests |
| routeApi.js | Route-related requests |
| index.js | API exports or aggregation |

---

## 6. Application Modules

### A. Passenger Module

The Passenger Module allows users to interact with the bus booking system.

Functionalities:

1. Register a new passenger.
2. Log in using email and password.
3. Search buses using source and destination.
4. View available buses.
5. Select the number of seats.
6. Confirm bus bookings.
7. View booking details.
8. Cancel bookings.

### B. Admin Module

The Admin Module provides administrative functionality.

Functionalities:

1. Admin login.
2. Access the admin dashboard.
3. Add new routes.
4. Add new buses.
5. View all bookings.
6. Manage transport-related records.

### C. Authentication Module

The system uses JWT Bearer Token authentication.

After successful login, the backend generates a JWT token.

The frontend uses the token when accessing protected APIs.

### D. Booking Module

The Booking Module handles:

- Passenger identification.
- Bus identification.
- Seat quantity.
- Seat availability.
- Fare calculation.
- Booking confirmation.
- Booking cancellation.

---

## 7. Application Workflow

### Passenger Booking Workflow

```mermaid
flowchart TD
    A["Passenger Opens Application"]
    B["Register / Login"]
    C["Search Bus"]
    D["Enter Source and Destination"]
    E["Fetch Available Buses"]
    F["Select Bus"]
    G["Select Number of Seats"]
    H["Submit Booking Request"]
    I["Backend Validates Seat Availability"]
    J{"Seats Available?"}
    K["Save Booking"]
    L["Display Booking Confirmation"]
    M["Display Booking Error"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J -->|Yes| K
    K --> L
    J -->|No| M
```

### Admin Workflow

```mermaid
flowchart TD
    A["Admin Opens Application"]
    B["Admin Login"]
    C["JWT Authentication"]
    D["Admin Dashboard"]
    E{"Select Operation"}
    F["Manage Routes"]
    G["Manage Buses"]
    H["View All Bookings"]
    I["Backend API"]
    J["Database"]
    K["Display Updated Information"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    E --> G
    E --> H
    F --> I
    G --> I
    H --> I
    I --> J
    J --> K
```

---

## 8. Backend API Documentation

**Base URL**

```text
http://localhost:8080
```

### Authentication Overview

The backend uses JWT Bearer Token authentication.

After successful passenger or admin login, the backend returns a JWT token.

For protected API endpoints, include:

```http
Authorization: Bearer <your_jwt_token>
```

### Access Roles

| Role | Description |
|---|---|
| PUBLIC | No authentication required |
| PASSENGER | Requires passenger JWT or an authorized admin JWT |
| ADMIN | Requires admin JWT |

### API Quick Reference

| No. | Method | Endpoint | Access |
|---|---|---|---|
| 1 | POST | /api/passengers/register | PUBLIC |
| 2 | POST | /api/passengers/login | PUBLIC |
| 3 | POST | /api/admin/login | PUBLIC |
| 4 | POST | /api/routes | ADMIN |
| 5 | POST | /api/buses | ADMIN |
| 6 | GET | /api/buses/search | PUBLIC |
| 7 | POST | /api/bookings | PASSENGER, ADMIN |
| 8 | DELETE | /api/bookings/{id} | PASSENGER, ADMIN |
| 9 | GET | /api/bookings | ADMIN |
| 10 | GET | /api/bookings/{id} | PASSENGER, ADMIN |

---

### API 1: Register a Passenger

Registers a new passenger.

**Method:** POST

**Endpoint:**

```http
/api/passengers/register
```

**Access:** PUBLIC

**Request Body:**

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

**Sample Response:**

```json
{
  "id": 1,
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "$2a$10$hashedPassword...",
  "phone": "9876543210"
}
```

**Description:**

- Accepts passenger registration details.
- Creates a new passenger record.
- Password should be securely hashed by the backend.

**Security note:** Password hashes should not be included in production API responses. Return only safe passenger information.

---

### API 2: Passenger Login

Authenticates a passenger.

**Method:** POST

**Endpoint:**

```http
/api/passengers/login
```

**Access:** PUBLIC

**Request Body:**

```json
{
  "email": "rahul@example.com",
  "password": "password123"
}
```

**Sample Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "role": "PASSENGER",
  "passengerId": 1,
  "email": "rahul@example.com"
}
```

**Description:**

- Verifies passenger credentials.
- Generates a JWT token.
- Returns passenger role and identification information.

---

### API 3: Admin Login

Authenticates an administrator.

**Method:** POST

**Endpoint:**

```http
/api/admin/login
```

**Access:** PUBLIC

**Request Body:**

```json
{
  "email": "admin@hcl.com",
  "password": "admin123"
}
```

**Sample Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "role": "ADMIN",
  "email": "admin@hcl.com"
}
```

**Default seeded admin credentials (development only):**

```text
Email: admin@hcl.com
Password: admin123
```

Do not use default credentials in production. Change or disable seeded credentials before deployment.

---

### API 4: Admin Adds a New Route

Creates a new bus route.

**Method:** POST

**Endpoint:**

```http
/api/routes
```

**Access:** ADMIN

**Headers:**

```http
Authorization: Bearer <admin_jwt_token>
Content-Type: application/json
```

**Request Body:**

```json
{
  "source": "Bhopal",
  "destination": "Indore",
  "distanceKm": 195.0,
  "fare": 350.0
}
```

**Sample Response:**

```json
{
  "id": 1,
  "source": "Bhopal",
  "destination": "Indore",
  "distanceKm": 195.0,
  "fare": 350.0
}
```

**Description:**

Allows an authorized administrator to create a route with source, destination, distance and fare.

---

### API 5: Admin Adds a New Bus

Creates a new bus associated with an existing route.

**Method:** POST

**Endpoint:**

```http
/api/buses
```

**Access:** ADMIN

**Headers:**

```http
Authorization: Bearer <admin_jwt_token>
Content-Type: application/json
```

**Request Body:**

```json
{
  "busNumber": "MP04-AB-1234",
  "busName": "Bhopal Express",
  "totalSeats": 40,
  "departureTime": "08:30 AM",
  "routeId": 1
}
```

**Sample Response:**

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

**Description:**

- Creates a new bus.
- Associates it with an existing route.
- Initializes available seats based on total seats.

---

### API 6: Search Buses by Source and Destination

Retrieves buses matching the requested route.

**Method:** GET

**Endpoint:**

```http
/api/buses/search?source=Bhopal&destination=Indore
```

**Access:** PUBLIC

**Query Parameters:**

| Parameter | Type | Required | Description |
|---|---|---|---|
| source | String | Yes | Starting city |
| destination | String | Yes | Destination city |

**Request Body:** None

**Sample Response:**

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

**Description:**

- Accepts source and destination as query parameters.
- Performs a case-insensitive route search.
- Returns matching buses and their availability.

---

### API 7: Book Bus Seats

Creates a new bus booking.

**Method:** POST

**Endpoint:**

```http
/api/bookings
```

**Access:** PASSENGER or ADMIN

**Headers:**

```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**

```json
{
  "passengerId": 1,
  "busId": 1,
  "seatsBooked": 2
}
```

**Sample Response:**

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

**Description:**

1. Receives passenger ID and bus ID.
2. Checks requested seat quantity.
3. Validates seat availability.
4. Calculates the total fare.
5. Creates a booking.
6. Updates available seats.
7. Returns booking confirmation.

For production use, the backend must also validate that the authenticated passenger is authorized to book for the specified passenger ID.

---

### API 8: Cancel a Booking

Cancels an existing booking.

**Method:** DELETE

**Endpoint:**

```http
/api/bookings/{id}
```

**Example:**

```http
/api/bookings/1
```

**Access:** PASSENGER or ADMIN

**Headers:**

```http
Authorization: Bearer <jwt_token>
```

**Path Parameter:**

| Parameter | Type | Description |
|---|---|---|
| id | Long | Booking ID to cancel |

**Request Body:** None

**Sample Response:**

```text
Booking cancelled and seats restored
```

**Description:**

- Identifies the booking.
- Cancels the booking.
- Restores the previously booked seats.
- Returns a cancellation response.

The backend should verify booking ownership for passengers and prevent repeated cancellation from restoring seats multiple times.

---

### API 9: Admin Views All Bookings

Retrieves all booking records.

**Method:** GET

**Endpoint:**

```http
/api/bookings
```

**Access:** ADMIN

**Headers:**

```http
Authorization: Bearer <admin_jwt_token>
```

**Request Body:** None

**Sample Response:**

Returns a JSON array of all booking objects.

**Description:**

Allows administrators to view booking records across the system.

---

### API 10: View Booking Details

Retrieves an individual booking using its ID.

**Method:** GET

**Endpoint:**

```http
/api/bookings/{id}
```

**Example:**

```http
/api/bookings/1
```

**Access:** PASSENGER or ADMIN

**Headers:**

```http
Authorization: Bearer <jwt_token>
```

**Path Parameter:**

| Parameter | Type | Description |
|---|---|---|
| id | Long | Booking ID |

**Request Body:** None

**Sample Response:**

Returns the matching booking object.

**Description:**

Allows an authorized passenger or administrator to retrieve booking information.

The backend should ensure passengers can only access their own bookings.

---

## 9. Authentication and Authorization

The system uses JWT (JSON Web Token) authentication.

### Authentication Workflow

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Backend
    participant Database

    User->>Frontend: Enter email and password
    Frontend->>Backend: POST Login Request
    Backend->>Database: Verify Credentials
    Database-->>Backend: User Information
    Backend-->>Frontend: JWT Token and Role
    Frontend-->>User: Login Success

    Note over Frontend,Backend: Token is sent with protected requests

    Frontend->>Backend: API Request + Bearer Token
    Backend->>Backend: Validate JWT and Role
    Backend-->>Frontend: Authorized Response
```

### JWT Header Example

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

### Role-Based Access

| Operation | Passenger | Admin |
|---|---|---|
| Register | Public endpoint | Public endpoint |
| Passenger login | Yes | No |
| Admin login | No | Yes |
| Search buses | Yes | Yes |
| Create route | No | Yes |
| Create bus | No | Yes |
| Book seats | Yes | Yes |
| Cancel booking | Authorized booking | Yes |
| View all bookings | No | Yes |
| View booking details | Own booking | Yes |

---

## 10. Database Design

The system logically manages four main data entities.

### Passenger

Stores passenger account information.

| Field | Description |
|---|---|
| id | Passenger ID |
| name | Passenger name |
| email | Passenger email |
| password | Securely hashed password |
| phone | Contact number |

### Bus

Stores bus information.

| Field | Description |
|---|---|
| id | Bus ID |
| busNumber | Registration number |
| busName | Bus name |
| totalSeats | Total seat capacity |
| availableSeats | Currently available seats |
| departureTime | Departure time |
| routeId | Associated route ID |

### Route

Stores route details.

| Field | Description |
|---|---|
| id | Route ID |
| source | Starting city |
| destination | Destination city |
| distanceKm | Route distance |
| fare | Route fare |

### Booking

Stores ticket booking information.

| Field | Description |
|---|---|
| id | Booking ID |
| passengerId | Associated passenger |
| busId | Associated bus |
| seatsBooked | Number of seats |
| totalFare | Total booking amount |
| bookingTime | Booking timestamp |
| status | Booking status |

### Logical Entity Relationships

```mermaid
erDiagram
    PASSENGER ||--o{ BOOKING : creates
    BUS ||--o{ BOOKING : receives
    ROUTE ||--o{ BUS : serves

    PASSENGER {
        long id PK
        string name
        string email
        string password
        string phone
    }

    ROUTE {
        long id PK
        string source
        string destination
        double distanceKm
        double fare
    }

    BUS {
        long id PK
        string busNumber
        string busName
        int totalSeats
        int availableSeats
        string departureTime
        long routeId FK
    }

    BOOKING {
        long id PK
        long passengerId FK
        long busId FK
        int seatsBooked
        double totalFare
        datetime bookingTime
        string status
    }
```

*This is a logical data model based on the supplied API request and response structures. Confirm actual database constraints and relationships against the backend entities.*

---

## 11. Installation and Setup

### Prerequisites

Install the following:

- Node.js and npm.
- Java Development Kit, if required by the backend.
- Git.
- Backend and database dependencies configured for this project.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Adrsh1901/Smart-Public-Transport-and-BT-Management-System.git
```

### Step 2: Navigate to the Project

```bash
cd Smart-Public-Transport-and-BT-Management-System
```

### Step 3: Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8080
```

The Axios configuration should use the same base URL convention.

Example:

```javascript
import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export default axiosClient;
```

Start the frontend:

```bash
npm run dev
```

### Step 4: Backend Setup

Start the backend service using the build and run instructions provided in the backend project.

The backend should be available at:

```text
http://localhost:8080
```

Ensure the database is configured and running before starting the backend.

### Step 5: Access the Application

Open the frontend URL displayed by the development server, usually:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:8080
```

---

## 12. API Testing

You can test the backend APIs using Postman or another HTTP client.

Recommended testing sequence:

1. Register a passenger.
2. Log in as a passenger.
3. Copy the passenger JWT token.
4. Log in as admin.
5. Copy the admin JWT token.
6. Create a route using the admin token.
7. Create a bus using the admin token.
8. Search for buses using source and destination.
9. Book seats using the passenger token.
10. Retrieve booking details.
11. Cancel the booking.
12. Retrieve all bookings using the admin token.

### Example: Search Bus Using cURL

```bash
curl -X GET \
"http://localhost:8080/api/buses/search?source=Bhopal&destination=Indore"
```

### Example: Book Seats Using cURL

```bash
curl -X POST \
"http://localhost:8080/api/bookings" \
-H "Content-Type: application/json" \
-H "Authorization: Bearer YOUR_JWT_TOKEN" \
-d '{
  "passengerId": 1,
  "busId": 1,
  "seatsBooked": 2
}'
```

---

## 13. Security Considerations

- Passwords should be securely hashed before storage.
- JWT tokens should be validated by the backend.
- Protected APIs should enforce role-based authorization.
- Passengers should only access their own booking information.
- Booking operations should validate seat availability.
- Seat updates and booking creation should be transaction-safe to prevent duplicate bookings.
- Sensitive credentials and JWT secrets should be stored in environment configuration.
- Password hashes and JWT secrets must never be exposed in API responses or committed to GitHub.
- Default admin credentials should be changed before production deployment.

---

## 14. Future Enhancements

Potential improvements include:

- Online payment gateway integration.
- Downloadable PDF tickets.
- Email and SMS booking notifications.
- Individual seat selection with seat numbers.
- Live bus tracking using GPS.
- Booking history with advanced filters.
- Route recommendations.
- Cancellation and refund management.
- Revenue analytics and reporting.
- Mobile application support.

---

## 15. Contributors

**Project:** Smart Public Transport and Bus Ticket Booking Management System

**GitHub Repository:**

https://github.com/Adrsh1901/Smart-Public-Transport-and-BT-Management-System

---

## Conclusion

The Smart Public Transport and Bus Ticket Booking Management System provides a centralized platform for passenger ticket booking and transport administration.

By using a layered client-server architecture, React-based frontend interfaces, REST APIs and JWT authentication, the system separates user interaction from backend processing and data management.

The modular architecture improves maintainability, code reusability, security and future scalability.

**The primary objective is to make public transport booking and management more convenient, efficient and organized.**
