import express from "express";
import {
  enrollCourse,
  getMyEnrollments,
  updateProgress,
} from "../controllers/enrollmentController.js";
import { protect, studentProtect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, studentProtect, enrollCourse);
router.get("/", protect, studentProtect, getMyEnrollments);
router.put("/", protect, studentProtect, updateProgress);

export default router;
