import express from "express";
import {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";
import { protect, teacherProtect } from "../middleware/authMiddleware.js";
import { generateCertificate } from "../utils/certificate.js";
import prisma from "../prismaClient.js";
import path from "path";

const router = express.Router();

// ------------------- Existing CRUD Routes -------------------
router.post("/", protect, teacherProtect, createCourse);
router.get("/", getCourses);
router.get("/:id", getCourseById);
router.put("/:id", protect, teacherProtect, updateCourse);
router.delete("/:id", protect, teacherProtect, deleteCourse);

// ------------------- Serve Certificates -------------------
router.use("/certificates", express.static(path.join(process.cwd(), "certificates")));

// ------------------- Mark Course Complete & Generate Certificate -------------------
router.post("/:courseId/complete", protect, async (req, res) => {
  const userId = req.user.id;
  const courseId = parseInt(req.params.courseId);

  try {
    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });

    if (!enrollment) return res.status(400).json({ error: "You are not enrolled in this course" });

    // Set progress to 100%
    await prisma.enrollment.update({
      where: { id: enrollment.id },
      data: { progress: 100 },
    });

    const user = await prisma.user.findUnique({ where: { id: userId } });
    const course = await prisma.course.findUnique({ where: { id: courseId } });

    const certificatePath = generateCertificate(user.name, course.title);

    res.json({ message: "Course completed! Certificate generated.", certificatePath });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to complete course" });
  }
});

export default router;
