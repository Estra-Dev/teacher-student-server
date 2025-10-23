import { Schema, model } from "mongoose";

const submissionSchema = new Schema({
  assignmentId: { type: String, required: true },
  studentId: { type: String, required: true },
  studentName: { type: String },
  content: String, // can be text or file link
  grade: Number,
  feedback: String,
  submittedAt: { type: Date, default: Date.now },
});

const Submission = model("Submission", submissionSchema);

export default Submission;