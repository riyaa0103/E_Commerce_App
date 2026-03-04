import express from "express";
import { generateCertificate } from "../utils/certificate.js";
import { protect } from "../middleware/authMiddleware.js";
import prisma from "../prismaClient.js";

const router = express.Router();

router.get("/:courseId", protect, async (req, res) => {
  const studentId = req.user.id;
  const courseId = parseInt(req.params.courseId);

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: studentId, courseId } },
  });

  if (!enrollment || enrollment.progress < 100) {
    return res.status(400).json({ error: "Complete all lessons to get the certificate" });
  }

  const user = await prisma.user.findUnique({ where: { id: studentId } });
  const course = await prisma.course.findUnique({ where: { id: courseId } });

  const filePath = generateCertificate(user.name, course.title);

  res.download(filePath); // Sends the PDF to the frontend
});

export default router;
