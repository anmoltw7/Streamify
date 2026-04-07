import express from "express"
import { generateStreamToken } from "../controllers/chat.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/token",protectRoute,generateStreamToken)

export default router; 