import Submission from "../model/submission.model.js";

export const getSubmissions = async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const submissions = await Submission.find({ assignmentId });
    res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createSubmission = async (req, res) => {
  try {
    const { assignmentId, content, studentName } = req.body;
    const submission = await Submission.create({
      assignmentId,
      studentId: req.auth.userId,
      studentName,
      content,
    });
    res.status(201).json(submission);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const gradeSubmission = async (req, res) => {
  try {
    const { id } = req.params; // submission id
    const { grade, feedback } = req.body;
    const updated = await Submission.findByIdAndUpdate(
      id,
      { grade, feedback },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};