
import { Router } from "express";
import { createSupportReply } from "../controllers/support.controller.js";

const router = Router();

router.post("/reply", createSupportReply);

export default router;
