import { useState } from "react";
import axios from "axios";
import Navbar from "@/components/Navbar";

interface Career {
  _id: string;
  name: string;
  description: string;
  minimumMarks: number;
  eligibleStreams: string[];
  entranceExams: string[];
  budgetRange: string;
  streamSwitchAllowed: boolean;
}

const CareerGuidance = () => {
  const [formData, setFormData] = useState({
    currentStream: "",
    marks: "",
    subjects: "",
    skills: "",
    budgetRange: "",
    reservationCategory: "",
    entranceExams: "",
  });

  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/career-recommendations",
        {
          currentStream: formData.currentStream,
          marks: Number(formData.marks),

          subjects: formData.subjects
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),

          skills: formData.skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),

          budgetRange: formData.budgetRange,

          reservationCategory: formData.reservationCategory,

          entranceExams: formData.entranceExams
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        }
      );

      setCareers(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch career recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
<div className="min-h-screen bg-background">
      <Navbar />    
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-center mb-2">
          Cross-Stream Career Guidance
        </h1>

        <p className="text-center text-gray-500 mb-10">
          Discover careers based on stream, marks, budget, skills and eligibility.
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {/* Stream */}
          <div>
            <label className="block mb-2 font-medium">
              Current Stream
            </label>

            <select
              name="currentStream"
              value={formData.currentStream}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              required
            >
              <option value="">Select Stream</option>
              <option value="Science">Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts">Arts</option>
              <option value="Diploma">Diploma</option>
              <option value="Vocational">Vocational</option>
            </select>
          </div>

          {/* Marks */}
          <div>
            <label className="block mb-2 font-medium">
              Marks Percentage
            </label>

            <input
              type="number"
              name="marks"
              value={formData.marks}
              onChange={handleChange}
              placeholder="Enter Marks"
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          {/* Subjects */}
          <div>
            <label className="block mb-2 font-medium">
              Subjects
            </label>

            <input
              type="text"
              name="subjects"
              value={formData.subjects}
              onChange={handleChange}
              placeholder="Physics, Chemistry, Math"
              className="w-full border rounded-lg p-3"
            />
          </div>

          {/* Skills */}
          <div>
            <label className="block mb-2 font-medium">
              Skills
            </label>

            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Communication, Coding"
              className="w-full border rounded-lg p-3"
            />
          </div>

          {/* Budget */}
          <div>
            <label className="block mb-2 font-medium">
              Budget Range
            </label>

            <select
              name="budgetRange"
              value={formData.budgetRange}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select Budget</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          {/* Reservation */}
          <div>
            <label className="block mb-2 font-medium">
              Reservation Category
            </label>

            <select
              name="reservationCategory"
              value={formData.reservationCategory}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select Category</option>
              <option value="General">General</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
              <option value="EWS">EWS</option>
            </select>
          </div>

          {/* Exams */}
          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">
              Entrance Exams
            </label>

            <input
              type="text"
              name="entranceExams"
              value={formData.entranceExams}
              onChange={handleChange}
              placeholder="JEE, NEET, CLAT"
              className="w-full border rounded-lg p-3"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="md:col-span-2 bg-black text-white py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition"
          >
            {loading
              ? "Finding Career Options..."
              : "Get Career Recommendations"}
          </button>
        </form>

        {/* RESULTS */}
        <div className="mt-14">
          <h2 className="text-3xl font-bold mb-6">
            Recommended Careers
          </h2>

          {careers.length === 0 ? (
            <div className="bg-gray-50 border rounded-xl p-8 text-center text-gray-500">
              No career recommendations yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {careers.map((career) => (
                <div
                  key={career._id}
                  className="border rounded-2xl p-6 shadow-sm bg-white"
                >
                  <h3 className="text-2xl font-bold mb-3">
                    {career.name}
                  </h3>

                  <p className="text-gray-600 mb-5">
                    {career.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-semibold">
                        Minimum Marks:
                      </span>{" "}
                      {career.minimumMarks}%
                    </p>

                    <p>
                      <span className="font-semibold">
                        Eligible Streams:
                      </span>{" "}
                      {career.eligibleStreams.join(", ")}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Entrance Exams:
                      </span>{" "}
                      {career.entranceExams.length > 0
                        ? career.entranceExams.join(", ")
                        : "Not Required"}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Budget:
                      </span>{" "}
                      {career.budgetRange}
                    </p>
                  </div>

                  {career.streamSwitchAllowed && (
                    <div className="mt-5 inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                      Stream Switching Allowed
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CareerGuidance;