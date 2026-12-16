import { Router } from "express";
import { createShoppingReply } from "../controllers/shopping.controller.js";

const router = Router();

router.post("/chat", createShoppingReply);

export default router;
