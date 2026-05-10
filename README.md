# Real-Time Expert Session Booking System

A full-stack MERN application for booking expert sessions with real-time slot updates and double-booking prevention.

---

#  Tech Stack

## Frontend
- React.js
- React Router DOM
- Axios
- Socket.io Client

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.io

---

#  Features

## Expert Listing
- View all experts
- Search experts by name
- Filter by category
- Pagination support

## Expert Details
- View expert information
- View available time slots
- Real-time slot updates

## Booking System
- Book expert sessions
- Form validation
- Prevent double booking
- Disable booked slots

## My Bookings
- Search bookings using email
- View booking status:
  - Pending
  - Confirmed
  - Completed

---

#  Real-Time Features

Implemented using Socket.io:
- Real-time slot updates
- Automatic slot disabling after booking

---

#  Double Booking Prevention

Implemented using:
- MongoDB unique index
- Backend validation

---

#  Folder Structure

```bash
backend/
frontend/
```

---

#  Backend Setup

```bash
cd backend
npm install
node server.js
```

---

#  Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

#  Environment Variables

Create `.env` file inside backend:

```env
PORT=5000
MONGO_URI=mongodb+srv://admin:Admin123@cluster0.cdjwopw.mongodb.net/?appName=Cluster0

```

---

#  Demo Video
https://drive.google.com/file/d/1DGL8IoOPkjhFLxpSbhGxevJPS8ONxKD6/view

---

# 👩‍💻 Author

Sahithi Dudipala
