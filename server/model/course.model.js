import { Schema, model } from "mongoose";

const courseSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  teacher: { type: Schema.Types.ObjectId, ref: "User", required: true },
  students: [{ type: Schema.Types.ObjectId, ref: "User" }],
  createdAt: { type: Date, default: Date.now },
});

const Course = model("Course", courseSchema);

export default Course;