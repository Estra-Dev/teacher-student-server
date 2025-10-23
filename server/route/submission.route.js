import express from "express";
import { createSubmission, getSubmissions, gradeSubmission } from "../controller/submission.controller.js";
import { requireAuth } from "../middleware/clerkAuth.js";

const router = express.Router();

router.get("/:assignmentId", requireAuth, getSubmissions);
router.post("/", requireAuth, createSubmission);
router.put("/:id/grade", requireAuth, gradeSubmission);

export default router;
