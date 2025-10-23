import Course from "../model/course.model.js";
import User from "../model/User.model.js";

export const createCourse = async (req, res) => {
  try {
    const clerkId = req.auth.userId;
    const user = await User.findOne({ clerkId });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { title, description } = req.body;
    const teacherId = req.auth.userId;
    console.log(req.user)
    console.log("Teacher", teacherId)
    const course = await Course.create({
      title,
      description,
      teacher: user._id,
    });
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("teacher", "name email");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const enrollCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    const student = await User.findOne({ clerkId: req.auth.userId });

    if (course.students.includes(student._id))
      return res.status(400).json({ message: "Already enrolled" });

    course.students.push(student._id);
    await course.save();
    res.json({ message: "Enrolled successfully", course });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};