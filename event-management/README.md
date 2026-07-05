# Event Management System

A full-stack MERN application for creating, managing, and registering for events — conferences, workshops, webinars, and more.

## Tech Stack
- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcrypt
- **Email:** Nodemailer
- **Tickets:** QR codes (`qrcode` package)

## Folder Structure
```
event-management/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/   # Navbar, EventCard, PrivateRoute
│   │   ├── pages/         # Home, Login, Register, CreateEvent, EventDetails, Dashboard
│   │   ├── services/      # api.js, authService.js, eventService.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/          # Express backend
│   ├── routes/       # authRoutes, eventRoutes, registrationRoutes
│   ├── controllers/  # authController, eventController, registrationController
│   ├── models/       # User, Event, Registration
│   ├── middleware/   # auth.js, errorHandler.js
│   ├── config/       # db.js
│   ├── utils/        # sendEmail.js, generateQRCode.js
│   ├── server.js
│   └── package.json
└── README.md
```

## Getting Started

### 1. Backend
```bash
cd server
npm install
cp .env.example .env   # fill in MongoDB URI, JWT secret, email credentials
npm run dev
```
Server runs on `http://localhost:5000`.

### 2. Frontend
```bash
cd client
npm install
npm start
```
App runs on `http://localhost:3000`.

## API Overview

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Log in, get JWT |
| GET/PUT | `/api/auth/profile` | View/update profile |
| GET | `/api/events` | List events (search, category, city, status, price filters) |
| GET | `/api/events/featured` | Featured events |
| GET | `/api/events/:id` | Event details |
| POST | `/api/events` | Create event (auth required) |
| PUT/DELETE | `/api/events/:id` | Update/delete event (owner/admin only) |
| GET | `/api/events/my-events` | Events you created |
| POST | `/api/registrations/:eventId` | Register for an event (sends email + QR ticket) |
| DELETE | `/api/registrations/:id` | Cancel a registration |
| GET | `/api/registrations/my-events` | Your registered events |
| GET | `/api/registrations/event/:eventId` | Attendee list (owner/admin only) |

## Next Steps / Bonus Ideas
- Add an admin-only dashboard page with attendee CSV export
- Add pagination to the event list
- Add image upload for event banners (e.g. Cloudinary)
- Add payment integration for paid events (Stripe/Razorpay)
- Deploy: frontend → Vercel, backend → Render/Railway, DB → MongoDB Atlas

## Notes
- Passwords are hashed with bcrypt; never stored in plain text.
- JWT is stored in `localStorage` on the client and attached via an Axios interceptor.
- QR codes are generated as base64 data URLs and embedded directly in the confirmation email.
