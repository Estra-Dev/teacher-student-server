import express from "express";
import { createAssignment, getAssignmentsByCourse } from "../controller/assignment.controller.js";
import { requireAuth, requireRole } from "../middleware/clerkAuth.js";

const router = express.Router();

router.post("/", requireAuth, requireRole("teacher"), createAssignment);
router.get("/:courseId", requireAuth, getAssignmentsByCourse);

export default router;
