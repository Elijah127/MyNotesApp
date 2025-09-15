import express from 'express';
import logger from './middleware/logger.js';
import protect from './middleware/auth.js';
import rateLimiter from "./middleware/rateLimiter.js";
import userRoute from "./Routes/userRoute.js"
import notesRoute from './Routes/notesRoute.js';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import cors from 'cors'
dotenv.config()
const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors({
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(rateLimiter);
app.use(logger);





// Routes 
app.use('/api/user', userRoute);
app.use('/api/notes', notesRoute);

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`sever app listening on port ${port}....`)
    })
});


