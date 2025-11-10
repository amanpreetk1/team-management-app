import express from 'express';
import dotenv from 'dotenv';

import taskRoutes from './routes/taskRoutes';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import errorHandler from './middlewares/errorHandler';
import cors from 'cors';

dotenv.config();
const app = express();
// ✅ Allow requests from your frontend
app.use(cors({
  origin: 'http://localhost:3000', // frontend origin
  credentials: true,               // if using cookies or auth headers
}));
app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
