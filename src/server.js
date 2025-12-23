import express from 'express';
import dotenv from 'dotenv';
import cors from "cors";

import connectDB from './config/db.js';
import UserRouter from './routes/userRoutes.js';
import dashboardRoutes from "./routes/dashboardRoutes.js";
import googleAuthRoutes from "./routes/googleAuthRoutes.js";
import scraperRoutes from "./routes/scraperRoutes.js";

const app = express();
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

app.use("/api/auth" , UserRouter)
app.use("/api/auth", googleAuthRoutes)
app.use("/api/dashboard", dashboardRoutes)
app.use("/api/scraper", scraperRoutes);

dotenv.config()
connectDB().then(() => {

    app.listen(process.env.PORT, () => {
        console.log("server started", process.env.PORT)
    });
}).catch((err) => {
    console.error(err)
});