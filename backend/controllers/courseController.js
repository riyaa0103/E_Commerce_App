import prisma from "../prismaClient.js";

// ✅ Create a new course (Teacher only)
export const createCourse = async (req, res) => {
  const { title, desc } = req.body;
  const teacherId = req.user.id; // From JWT

  try {
    const course = await prisma.course.create({
      data: { title, desc, teacherId },
    });
    res.status(201).json(course);
  } catch (err) {
    console.error("Error creating course:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get all courses
export const getCourses = async (req, res) => {
  try {
    const courses = await prisma.course.findMany({
      include: { teacher: true },
      orderBy: { id: "desc" },
    });
    res.json(courses);
  } catch (err) {
    console.error("Error fetching courses:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get single course by ID
export const getCourseById = async (req, res) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { lessons: true, quizzes: true },
    });

    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    console.error("Error fetching course:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update course (Teacher only)
export const updateCourse = async (req, res) => {
  const { id } = req.params;
  const { title, desc } = req.body;
  const teacherId = req.user.id;

  try {
    const course = await prisma.course.findUnique({ where: { id: parseInt(id) } });
    if (!course) return res.status(404).json({ message: "Course not found" });
    if (course.teacherId !== teacherId)
      return res.status(403).json({ message: "Not authorized to edit this course" });

    const updated = await prisma.course.update({
      where: { id: parseInt(id) },
      data: { title, desc },
    });

    res.json(updated);
  } catch (err) {
    console.error("Error updating course:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete course (Teacher only) safely
export const deleteCourse = async (req, res) => {
  const { id } = req.params;
  const teacherId = req.user.id;

  try {
    // Find course first
    const course = await prisma.course.findUnique({ where: { id: parseInt(id) } });
    if (!course) return res.status(404).json({ message: "Course not found" });

    // Check if teacher owns this course
    if (course.teacherId !== teacherId)
      return res.status(403).json({ message: "Not authorized to delete this course" });

    // Delete all lessons associated with this course
    await prisma.lesson.deleteMany({ where: { courseId: parseInt(id) } });

    // Now delete the course
    await prisma.course.delete({ where: { id: parseInt(id) } });

    res.json({ message: "✅ Course and its lessons deleted successfully" });
  } catch (err) {
    console.error("Error deleting course:", err);
    res.status(500).json({ error: "Failed to delete course" });
  }
};
