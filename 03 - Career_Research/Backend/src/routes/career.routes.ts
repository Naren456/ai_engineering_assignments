import { Router } from "express";
import { createCareerAnalysis } from "../controllers/career.controller.js";

const router = Router();

router.post("/analyze", createCareerAnalysis);

export default router;
