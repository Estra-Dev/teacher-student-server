import { Schema, model } from "mongoose";

const discussionSchema = new Schema({
  courseId: { type: String, required: true },
  userId: { type: String, required: true }, // Clerk user id
  message: { type: String, required: true },
  userName: { type: String },
}, { timestamps: true });

const Discussion = model("Discussion", discussionSchema);

export default Discussion;