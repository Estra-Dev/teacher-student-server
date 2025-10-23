import express from "express";
import { registerUser } from "../controller/auth.controller.js";
import bodyParser from "body-parser";
import { requireAuth } from "../middleware/clerkAuth.js";
import { getUserProfile, updateUserRole } from "../controller/user.controller.js";

const router = express.Router();

router.post(
  "/register",
  bodyParser.raw({ type: "application/json" }),
  registerUser
);
router.get("/profile", requireAuth, getUserProfile);
router.put("/update-role", requireAuth, updateUserRole);

export default router;
