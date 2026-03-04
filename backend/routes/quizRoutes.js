import express from "express";
import { addQuiz, getQuizzesByLesson } from "../controllers/quizController.js";
import { protect, teacherProtect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add a quiz to a lesson (teacher only)
router.post("/", protect, teacherProtect, addQuiz);

// Get all quizzes for a lesson
router.get("/lesson/:lessonId", getQuizzesByLesson);

export default router;
