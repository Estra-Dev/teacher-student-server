import Discussion from "../model/discussion.model.js";

export const getDiscussions = async (req, res) => {
  try {
    const { courseId } = req.params;
    const discussions = await Discussion.find({ courseId }).sort({ createdAt: 1 });
    res.json(discussions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createDiscussion = async (req, res) => {
  try {
    const { courseId, message, userName } = req.body;
    const discussion = await Discussion.create({
      courseId,
      userId: req.auth.userId,
      message,
      userName,
    });
    res.status(201).json(discussion);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
