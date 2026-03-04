import prisma from "../prismaClient.js";

// ✅ Enroll student in a course
export const enrollCourse = async (req, res) => {
  const { courseId } = req.body;
  const userId = req.user.id; // Student from JWT

  try {
    // Check if already enrolled
    const existing = await prisma.enrollment.findFirst({
      where: { userId, courseId: parseInt(courseId) },
    });
    if (existing) {
      return res.status(400).json({ error: "Already enrolled in this course." });
    }

    const enrollment = await prisma.enrollment.create({
      data: { userId, courseId: parseInt(courseId) },
      include: { course: true },
    });

    res.json({ message: "Enrollment successful!", enrollment });
  } catch (err) {
    console.error("Enrollment error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get all enrolled courses for the logged-in student
export const getMyEnrollments = async (req, res) => {
  const userId = req.user.id;

  try {
    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      include: { course: true },
    });

    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update progress in a course
export const updateProgress = async (req, res) => {
  const { enrollmentId, progress } = req.body;

  try {
    const updated = await prisma.enrollment.update({
      where: { id: parseInt(enrollmentId) },
      data: { progress: parseInt(progress) },
    });

    res.json({ message: "Progress updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
