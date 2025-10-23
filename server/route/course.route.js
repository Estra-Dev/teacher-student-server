import express from "express";
import { createCourse, getCourses, enrollCourse } from "../controller/course.controller.js";
import { requireAuth, requireRole } from "../middleware/clerkAuth.js";

const router = express.Router();

router.post("/", requireAuth, createCourse, requireRole("teacher"));
router.get("/", requireAuth, getCourses);
router.post("/:id/enroll", requireAuth, enrollCourse);

export default router;
