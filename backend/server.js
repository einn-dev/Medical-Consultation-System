require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const connectDB = require('./db/connection');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware — allow requests from file:// and localhost
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());

const path = require('path');

// Add this line to serve your static files
app.use(express.static(path.join(__dirname, '../frontend')));
// Routes
app.use('/api/patients',      require('./routes/patients'));
app.use('/api/doctors',       require('./routes/doctors'));
app.use('/api/appointments',  require('./routes/appointments'));
app.use('/api/consultations', require('./routes/consultations'));
app.use('/api/billing',       require('./routes/billing'));
app.use('/api/auth',          require('./routes/auth'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'MedCare Clinic API is running!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
