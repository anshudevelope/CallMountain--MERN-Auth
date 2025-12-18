import express from 'express';
import cors from 'cors';
import 'dotenv/config.js';
import cookieParser from 'cookie-parser';
import connecedDB from './config/mongoDb.js';
import authRouter from './routes/authRouter.js';
import userRouter from './routes/userRouter.js';

const app = express();
const port = process.env.PORT || 8000;
connecedDB();

const allowedOrigins = [
  'http://localhost:5173',
  'https://callmountain-mern-auth-client-1.onrender.com'
];

app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (Postman, mobile apps)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// const allowedOrigins = ['http://localhost:5173']
app.use(express.json());
app.use(cookieParser());
// app.use(cors({ origin: allowedOrigins, credentials: true }))


// API Endpoints
app.get('/', (req, res) => {
    res.send("Backend starts")
})

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

app.listen(port, () => {
    console.log(`Server running on port no: ${port}`)
})