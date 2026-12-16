import { Router } from "express";
import { evaluateInterview } from "../controllers/interview.controller.js";

const router = Router();

router.post("/evaluate", evaluateInterview);

export default router;
