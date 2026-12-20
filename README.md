
# StayScape – Airbnb Clone (Full Stack)

**Student:** Praneeth Kanakam  
**Domain:** Full Stack Development  
**Repository:** https://github.com/praneethkanakam20-cell/Airbnb-clone  
**Frontend:** https://travora-jn6t.onrender.com  
**Backend:** https://airbnb-clone-backend-v1xa.onrender.com

---

## 1. Overview

StayScape is an Airbnb-inspired full-stack property discovery and booking platform. Guests can explore properties, search by location, filter listings, check availability, make bookings, and submit reviews for completed stays. Hosts can manage their property listings through a dedicated host dashboard.

## 2. Tech Stack

### Frontend
- React
- Vite
- React Router DOM
- Axios
- React DatePicker
- Leaflet
- React Leaflet
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- dotenv
- CORS

**Note:** Exact package versions are available in `frontend/package.json` and `backend/package.json`.

## 3. Features

### Module 1 – Backend Foundation
- [x] MongoDB data models for Users, Listings, Bookings and Reviews.
- [x] REST API development.
- [x] Property CRUD operations.
- [x] User registration and login.
- [x] JWT authentication.
- [x] Role-based authorization.

### Module 2 – Frontend: Listings & Search
- [x] Live backend API integration.
- [x] Responsive property listing grid.
- [x] Location-based search.
- [x] Category filtering.
- [x] Minimum and maximum price filtering.
- [x] Price sorting.
- [x] Loading, error and empty states.
- [x] Floating property information on images.

### Module 3 – Booking Flow
- [x] Check-in and check-out date selection.
- [x] Booking availability validation.
- [x] Date validation.
- [x] Booking creation.
- [x] Overlapping booking prevention.
- [x] Transaction-based booking logic.

### Module 4 – Maps, Reviews & Host Dashboard
- [x] Property map integration using Leaflet and OpenStreetMap.
- [x] Guest review system.
- [x] Average rating aggregation.
- [x] My Bookings page.
- [x] Host Dashboard.
- [x] Create, update and delete property listings.
- [x] Role-based Guest and Host UI.

### Module 5 – Deployment & Polish
- [x] Backend deployment on Render.
- [x] Frontend deployment configuration.
- [ ] Production API connectivity verification.
- [ ] Production CORS verification.
- [ ] Complete end-to-end production testing.
- [ ] Final performance and security review.

### Additional Features
- [x] Responsive property cards.
- [x] Image hover animations.
- [x] Floating location and price information.
- [x] Terracotta and Ivory themed UI.

## 4. Screenshots

Add screenshots inside a `screenshots` folder.

### Home Page
![Home Page](screenshots/home.png)

### Property Details
![Property Details](screenshots/property-details.png)

### Booking Flow
![Booking](screenshots/booking.png)

### Host Dashboard
![Host Dashboard](screenshots/host-dashboard.png)

### Reviews
![Reviews](screenshots/reviews.png)

## 5. Getting Started

### Prerequisites
- Node.js
- npm
- MongoDB Atlas
- Git

### Clone Repository

```bash
git clone https://github.com/praneethkanakam20-cell/Airbnb-clone.git

cd Airbnb-clone
```

### Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

Backend runs at:

```text
http://localhost:5000
```

**API Configuration:**

Update `frontend/src/services/service.js` to use the local backend when developing locally:

```javascript
baseURL: "http://localhost:5000/api"
```

For deployed frontend usage:

```javascript
baseURL: "https://airbnb-clone-backend-v1xa.onrender.com/api"
```

## 6. Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | JWT authentication secret |
| JWT_EXPIRES_IN | JWT expiration duration |

**Security:** Never upload `.env` files or secret credentials to GitHub.

## 7. API Reference

All API routes are prefixed with `/api`.

| Method | Route | Authentication | Description |
|---|---|---|---|
| POST | `/users/register` | No | Register user |
| POST | `/users/login` | No | User login |
| GET | `/listing/all-lists` | No | Get all listings |
| GET | `/listing/:id` | No | Get listing details |
| POST | `/listing/create-list` | Host | Create listing |
| GET | `/listing/my-listings` | Host | Get host listings |
| PUT | `/listing/:id` | Host | Update listing |
| DELETE | `/listing/:id` | Host | Delete listing |
| GET | `/bookings/availability` | No | Check booking availability |
| POST | `/bookings` | Guest | Create booking |
| GET | `/bookings/my-bookings` | Guest | Get guest bookings |
| GET | `/reviews/listing/:listingId` | No | Get listing reviews |
| POST | `/reviews` | Guest | Submit review |

Protected routes require:

```text
Authorization: Bearer <JWT>
```

## 8. Tests

The following scenarios were manually tested during development:

- User registration and login.
- Host and guest role authorization.
- Property creation, updating and deletion.
- Location and price filtering.
- Booking availability validation.
- Invalid date selection.
- Booking creation.
- Double-booking prevention.
- Map integration.
- Review submission and display.

Automated test scripts have not yet been configured.

## 9. Known Limitations

- Production frontend-to-backend API connectivity is currently under troubleshooting.
- Production CORS configuration needs verification.
- Chrome Safe Browsing displayed a warning for an earlier deployment domain.
- Some externally hosted property images may become unavailable.
- Sample property coordinates may be approximate.
- Frontend API URL is currently hardcoded and can be improved using environment variables.

## 10. Deployment

### Backend – Render

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `node server.js`

Backend URL:

https://airbnb-clone-backend-v1xa.onrender.com

### Frontend – Render Static Site

- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

Production deployment should be considered complete only after verifying API connectivity, CORS, authentication, bookings and reviews.

---

**Developed by:** Praneeth Kanakam  
**Project:** StayScape – Airbnb Clone  
**Domain:** Full Stack Web Development
