# Coupons and Offers Management System

A full-stack web application for managing coupons and offers using Spring Boot (backend), React (frontend), and a database.

## Features

- **Admin Panel**: Create, update, and manage coupons and offers
- **User Interface**: Browse available offers and coupons
- **Database Integration**: Persistent storage for all data
- **RESTful API**: Clean API endpoints for frontend communication
- **Modern UI**: Responsive React frontend

## Tech Stack

### Backend
- Spring Boot 3.x
- Spring Data JPA
- Spring Security
- H2 Database (development) / PostgreSQL (production)
- REST API

### Frontend
- React 18
- React Router
- Axios for API calls
- Bootstrap for styling

### Development Tools
- Maven for backend build
- npm for frontend build
- Git for version control

## Project Structure

```
coupons-and-offers/
├── backend/                 # Spring Boot application
│   ├── src/main/java/com/coupons/
│   │   ├── Application.java
│   │   ├── controller/      # REST controllers
│   │   ├── model/          # JPA entities
│   │   ├── repository/     # JPA repositories
│   │   └── service/        # Business logic
│   └── src/main/resources/
│       ├── application.yml # Configuration
│       └── data.sql        # Initial data
├── frontend/               # React application
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service calls
│   │   └── App.js         # Main app component
│   └── package.json
└── README.md
```

## Installation

### Prerequisites
- Java 17+
- Node.js 16+
- Maven 3.6+

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `mvn clean install`
3. Run the application: `mvn spring-boot:run`

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm start`

## API Endpoints

### Coupons
- `GET /api/coupons` - Get all coupons
- `GET /api/coupons/{id}` - Get coupon by ID
- `POST /api/coupons` - Create new coupon
- `PUT /api/coupons/{id}` - Update coupon
- `DELETE /api/coupons/{id}` - Delete coupon

### Offers
- `GET /api/offers` - Get all offers
- `GET /api/offers/{id}` - Get offer by ID
- `POST /api/offers` - Create new offer
- `PUT /api/offers/{id}` - Update offer
- `DELETE /api/offers/{id}` - Delete offer

## Database Schema

### Coupons Table
- id (Primary Key)
- code (Unique coupon code)
- description
- discountPercentage
- validFrom
- validUntil
- isActive
- createdAt
- updatedAt

### Offers Table
- id (Primary Key)
- title
- description
- category
- discountAmount
- validFrom
- validUntil
- isActive
- createdAt
- updatedAt

## Usage

1. Start the backend server on port 8080
2. Start the frontend development server on port 3000
3. Access the application at `http://localhost:3000`
4. Use the admin panel to manage coupons and offers
5. Browse available offers on the main page

## Development

### Adding New Features
1. Create database entities in `backend/src/main/java/com/coupons/model/`
2. Create repositories in `backend/src/main/java/com/coupons/repository/`
3. Implement services in `backend/src/main/java/com/coupons/service/`
4. Create controllers in `backend/src/main/java/com/coupons/controller/`
5. Add frontend components in `frontend/src/components/`
6. Update routing in `frontend/src/App.js`

## License

MIT License