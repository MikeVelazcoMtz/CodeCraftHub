const { app, PORT } = require('./config/server');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');

// Setup Dotenv
require('dotenv').config();

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/users', userRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});