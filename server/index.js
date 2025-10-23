import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import userRoutes from './route/user.route.js';
import courseRoutes from "./route/course.route.js";
import assignmentRoutes from "./route/assignment.route.js";
import submissionRoutes from "./route/submission.route.js";
import discussionRoutes from "./route/discussion.route.js";
import gradeRoutes from "./route/grade.route.js";

const app = express();
const PORT = process.env.PORT || 5000;

dotenv.config();
connectDB()

app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/discussions", discussionRoutes);
app.use("/api/grades", gradeRoutes);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});