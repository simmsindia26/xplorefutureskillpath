const Career = require('../models/Career');

const getCareerRecommendations = async (req, res) => {
  try {
    const {
      currentStream,
      marks,
      subjects,
      skills,
      budgetRange,
      reservationCategory,
      entranceExams,
    } = req.body;

    const careers = await Career.find();

    const recommendations = careers.filter((career) => {
      const streamMatch =
        career.eligibleStreams.includes(currentStream) ||
        career.streamSwitchAllowed;

      const marksMatch = marks >= career.minimumMarks;

      const subjectMatch =
        career.requiredSubjects.length === 0 ||
        career.requiredSubjects.every((sub) =>
          subjects.includes(sub)
        );

      const examMatch =
        career.entranceExams.length === 0 ||
        career.entranceExams.some((exam) =>
          entranceExams.includes(exam)
        );

      const budgetMatch =
        !career.budgetRange ||
        career.budgetRange === budgetRange;

      const reservationMatch =
        career.reservationCategories.length === 0 ||
        career.reservationCategories.includes(reservationCategory);

      return (
        streamMatch &&
        marksMatch &&
        subjectMatch &&
        examMatch &&
        budgetMatch &&
        reservationMatch
      );
    });

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCareerRecommendations,
};