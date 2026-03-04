import prisma from "../prismaClient.js";

// Add quiz to a lesson
export const addQuiz = async (req, res) => {
  const { question, options, answer, lessonId } = req.body;

  if (!question || !options || options.length < 2 || answer == null || !lessonId) {
    return res.status(400).json({ error: "All fields are required and must be valid" });
  }

  try {
    const quiz = await prisma.quiz.create({
      data: {
        question,
        options,                   // JSON array
        answer,                     // correct option index
        lessonId: parseInt(lessonId)
      },
    });
    res.json({ message: "Quiz added successfully!", quiz });
  } catch (err) {
    console.error("Failed to add quiz:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get quizzes for a lesson
export const getQuizzesByLesson = async (req, res) => {
  try {
    const lessonId = parseInt(req.params.lessonId);
    if (isNaN(lessonId)) return res.status(400).json({ error: "Invalid lesson ID" });

    const quizzes = await prisma.quiz.findMany({
      where: { lessonId },
    });

    res.json(quizzes);
  } catch (err) {
    console.error("Failed to fetch quizzes:", err);
    res.status(500).json({ error: err.message });
  }
};
