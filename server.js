require('dotenv').config();

// Import express (Common JS)
const express = require('express');

// Initialize express application
const app = express();

// Define port number to use for app to listen on
const PORT = 5000;

// Import CORS so React frontend can talk to this api
const cors = require('cors');

// Import mongoose
const mongoose = require('mongoose');

//Import router 
const taskRoutes = require('./routes/taskRoutes');

//Import authRoutes
const authRoutes = require('./routes/auth');

// Connect to mongoose
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanager')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.log('Failed to connect to MongoDB', err));

// Middleware to parse JSON request bodies
app.use(express.json());
// Initialize Cors
app.use(cors());

// Get route for the root path ('/')
app.get('/', (req, res) => {
  res.json({
    message: 'API is running'
  })
});

// Mounts the router at the base path
app.use('/api/tasks', taskRoutes);

app.use('/api/auth', authRoutes);

// PORT the server should listen to 
app.listen(PORT, () => {
  console.log(`Server has started on ${PORT}`);
})

