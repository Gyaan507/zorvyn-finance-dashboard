const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const recordRoutes = require('./routes/recordRoutes')
const dashboardRoutes = require('./routes/dashboardRoutes'); 


const app = express();

// Middleware
app.use(cors()); 
app.use(express.json()); 

app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Finance Dashboard API is running smoothly.' });
});

app.use('/api/users', userRoutes); 
app.use('/api/records', recordRoutes);
app.use('/api/dashboard', dashboardRoutes);

module.exports = app;