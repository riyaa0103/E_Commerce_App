import prisma from "../prismaClient.js";

// Add lesson
export const addLesson = async (req, res) => {
  const { title, content, videoUrl, courseId } = req.body;
  if (!title || !content || !courseId) {
    return res.status(400).json({ error: "Title, content, and courseId are required." });
  }

  try {
    const lesson = await prisma.lesson.create({
      data: {
        title,
        content,
        videoUrl: videoUrl?.trim() || null,
        courseId: parseInt(courseId),
      },
    });
    res.json({ message: "Chapter added successfully!", lesson });
  } catch (err) {
    console.error("Failed to add lesson:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get lessons for a course
export const getLessonsByCourse = async (req, res) => {
  try {
    const courseId = parseInt(req.params.courseId);
    const lessons = await prisma.lesson.findMany({ where: { courseId } });
    res.json(lessons);
  } catch (err) {
    console.error("Failed to fetch lessons:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get single lesson
export const getLessonById = async (req, res) => {
  try {
    const lessonId = parseInt(req.params.lessonId);
    if (isNaN(lessonId)) return res.status(400).json({ error: "Invalid lesson ID" });

    const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) return res.status(404).json({ error: "Lesson not found" });

    res.json(lesson);
  } catch (err) {
    console.error("Failed to fetch lesson:", err);
    res.status(500).json({ error: err.message });
  }
};

// Update lesson
export const updateLesson = async (req, res) => {
  try {
    const lessonId = parseInt(req.params.lessonId);
    const { title, content, videoUrl } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required." });
    }

    const updatedLesson = await prisma.lesson.update({
      where: { id: lessonId },
      data: {
        title,
        content,
        videoUrl: videoUrl?.trim() || null,
      },
    });

    res.json({ message: "Lesson updated successfully!", lesson: updatedLesson });
  } catch (err) {
    console.error("Failed to update lesson:", err);
    res.status(500).json({ error: err.message });
  }
};

// Delete lesson
export const deleteLesson = async (req, res) => {
  try {
    const lessonId = parseInt(req.params.lessonId);

    await prisma.lesson.delete({ where: { id: lessonId } });
    res.json({ message: "Lesson deleted successfully!" });
  } catch (err) {
    console.error("Failed to delete lesson:", err);
    res.status(500).json({ error: err.message });
  }
};
