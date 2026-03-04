import express from "express";
import prisma from "../prismaClient.js";
import {
  addLesson,
  getLessonsByCourse,
  updateLesson,
  deleteLesson,
} from "../controllers/lessonController.js";
import { protect, teacherProtect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add a lesson/chapter (teacher only)
router.post("/", protect, teacherProtect, addLesson);

// Get single lesson by ID (must be BEFORE /:courseId)
router.get("/lesson/:lessonId", async (req, res) => {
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
});

// Get lessons by course
router.get("/:courseId", getLessonsByCourse);

// Update lesson (teacher only)
router.put("/:lessonId", protect, teacherProtect, updateLesson);

// Delete lesson (teacher only)
router.delete("/:lessonId", protect, teacherProtect, deleteLesson);

export default router;
