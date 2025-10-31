// index.js

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import chatbotRoute from "./routes/chatbotRoute.js";

const app = express();
dotenv.config();

const port = process.env.PORT;

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB)
.then(() => {
    console.log("Connected to DB");
})
.catch(err => {
    console.log("Connection failed", err);
});

app.use("/api/v1", chatbotRoute);

app.listen(port, ()=>{
    console.log("Server is running");
});
