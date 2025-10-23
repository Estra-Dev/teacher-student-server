import express from "express";
import { createDiscussion, getDiscussions } from "../controller/discussion.controller.js";
import { requireAuth } from "../middleware/clerkAuth.js";

const router = express.Router();

router.get("/:courseId", requireAuth, getDiscussions);
router.post("/", requireAuth, createDiscussion);

export default router;
