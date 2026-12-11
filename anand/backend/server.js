require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ message: 'MongoDB User API is running.' });
});

app.use('/api/users', userRoutes);

// Keep unmatched routes and thrown errors in the same JSON format.
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});
app.use(errorMiddleware);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed because MongoDB is unavailable.');
    process.exitCode = 1;
  }
};

startServer();
