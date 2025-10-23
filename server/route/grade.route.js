import express from "express";
import { assignGrade } from "../controller/grade.controller.js";
import { requireAuth } from "../middleware/clerkAuth.js";

const router = express.Router();

router.post("/", requireAuth, assignGrade);

export default router;
