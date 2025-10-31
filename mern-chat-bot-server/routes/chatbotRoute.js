// chatbotRoute.js

import express from "express";
import { Message } from "../controller/chatbotController.js";

const router = express.Router()

router.post("/message", Message)

export default router;