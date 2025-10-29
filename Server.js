import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";

import dbConnection from "./src/config/dbConnection.js";

import notesRoutes from "./src/routes/notes.routes.js";
import authRoutes from "./src/routes/auth.routes.js";

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/notes", notesRoutes);
app.use("/api/auth", authRoutes);

// Database Function
dbConnection();

// Server listening code
app.listen(process.env.WEBPORT, () => {
    console.log(`* ${process.env.WEBPORT} Port Starts and running`);
});