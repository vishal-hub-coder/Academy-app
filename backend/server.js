
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const app = express();

dotenv.config();
connectDB();

app.use(express.json());
app.use(require('cors')());

app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/teachers', require('./routes/teacherRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));

const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
