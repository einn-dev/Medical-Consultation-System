node # MedCare Clinic — Medical Consultation Database System

## Project Structure

```
Medical-Consultation/
├── frontend/
│   ├── index.html          ← Your existing HTML (unchanged)
│   ├── assets/
│   │   └── hospital.jfif
│   ├── css/
│   │   └── styles.css      ← Extracted from <style> block
│   └── js/
│       └── api.js          ← All fetch() calls to backend
│
├── backend/
│   ├── server.js           ← Express entry point
│   ├── .env                ← MongoDB URI + PORT
│   ├── package.json
│   ├── db/
│   │   └── connection.js   ← Mongoose connect
│   ├── models/
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   ├── Appointment.js
│   │   ├── Consultation.js
│   │   └── Billing.js
│   ├── controllers/
│   │   ├── authCtrl.js
│   │   ├── patientCtrl.js
│   │   ├── doctorCtrl.js
│   │   ├── appointmentCtrl.js
│   │   ├── consultationCtrl.js
│   │   └── billingCtrl.js
│   └── routes/
│       ├── auth.js
│       ├── patients.js
│       ├── doctors.js
│       ├── appointments.js
│       ├── consultations.js
│       └── billing.js
│
└── README.md
```

## Tech Stack
- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose

## Setup Instructions

### 1. Install MongoDB
- Download: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (free cloud): https://www.mongodb.com/atlas

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Configure Environment
Edit `backend/.env`:
```
MONGO_URI=mongodb://localhost:27017/medcare_clinic
PORT=3000
```
If using Atlas, replace MONGO_URI with your Atlas connection string.

### 4. Start the Backend
```bash
# Regular start
node server.js

# Auto-restart on file changes (install nodemon first)
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
Server running on http://localhost:3000
```

### 5. Open the Frontend
Open `frontend/index.html` in your browser.
Use **Live Server** extension in VS Code for best results.

## API Endpoints

| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| POST   | /api/auth/login             | Login with role          |
| GET    | /api/patients               | Get all patients         |
| POST   | /api/patients               | Add new patient          |
| DELETE | /api/patients/:id           | Delete patient           |
| GET    | /api/doctors                | Get all doctors          |
| POST   | /api/doctors                | Add new doctor           |
| DELETE | /api/doctors/:id            | Delete doctor            |
| GET    | /api/appointments           | Get all appointments     |
| POST   | /api/appointments           | Schedule appointment     |
| DELETE | /api/appointments/:id       | Delete appointment       |
| GET    | /api/consultations          | Get all consultations    |
| POST   | /api/consultations          | Add consultation + bill  |
| DELETE | /api/consultations/:id      | Delete consultation      |
| GET    | /api/billing                | Get all billing records  |
| POST   | /api/billing                | Create manual bill       |
| PATCH  | /api/billing/:id/pay        | Mark bill as paid        |
| GET    | /api/billing/search?name=   | Search billing by name   |

## Default Login Credentials

| Username       | Password  | Role          |
|----------------|-----------|---------------|
| admin          | password  | Administrator |
| doctor1        | password  | Doctor        |
| receptionist   | password  | Receptionist  |
| cashier1       | password  | Cashier       |
