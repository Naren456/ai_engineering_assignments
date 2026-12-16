import { Router } from "express";
import { createHelpdeskReply } from "../controllers/helpdesk.controller.js";

const router = Router();

router.post("/chat", createHelpdeskReply);

export default router;
