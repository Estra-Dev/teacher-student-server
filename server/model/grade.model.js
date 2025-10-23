import { Schema, model } from "mongoose";

const gradeSchema = new Schema({
  student: { type: Schema.Types.ObjectId, ref: "User", required: true },
  course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  assignment: { type: Schema.Types.ObjectId, ref: "Assignment" },
  score: Number,
  feedback: String,
}, { timestamps: true });

const Grade = model("Grade", gradeSchema);

export default Grade;