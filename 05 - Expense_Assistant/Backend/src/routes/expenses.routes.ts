import { Router } from "express";
import { createExpenseReply } from "../controllers/expenses.controller.js";

const router = Router();

router.post("/chat", createExpenseReply);

export default router;
