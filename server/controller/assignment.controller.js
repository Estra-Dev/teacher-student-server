import Assignment from "../model/assignment.model.js";
import User from "../model/User.model.js";

export const createAssignment = async (req, res) => {
  try {

    const clerkId = req.auth.userId;
    const user = await User.findOne({ clerkId });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { courseId, title, description, dueDate } = req.body;
    const assignment = await Assignment.create({
      course: courseId,
      title,
      description,
      dueDate,
      createdBy: user._id,
    });
    res.status(201).json(assignment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAssignmentsByCourse = async (req, res) => {
  try {
    const assignments = await Assignment.find({ course: req.params.courseId });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};