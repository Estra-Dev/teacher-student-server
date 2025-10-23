import { Schema, model } from "mongoose";

const assignmentSchema = new Schema({
  course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  title: { type: String, required: true },
  description: String,
  dueDate: Date,
  createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

const Assignment = model("Assignment", assignmentSchema);

export default Assignment;