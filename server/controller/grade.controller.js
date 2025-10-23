import Grade from "../model/grade.model.js";

export const assignGrade = async (req, res) => {
  try {
    const { studentId, courseId, assignmentId, score, feedback } = req.body;
    const grade = await Grade.create({
      student: studentId,
      course: courseId,
      assignment: assignmentId,
      score,
      feedback,
    });
    res.status(201).json(grade);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};