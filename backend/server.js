const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/careers', require('./routes/careerRoutes'));
app.use('/api/interests', require('./routes/interestRoutes'));
app.use('/api/weaknesses', require('./routes/weaknessRoutes'));
app.use('/api/roadmaps', require('./routes/roadmapRoutes'));
app.use('/api/goals', require('./routes/goalRoutes'));
app.use('/api/community', require('./routes/communityRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/enrollments', require('./routes/enrollmentRoutes'));
app.use('/api/progress', require('./routes/progressRoutes'));
app.use('/api/career-recommendations', require('./routes/careerRecommendationRoutes'));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
