
import { useState } from "react";

import SurveyForm from "./components/SurveyForm";
import Summary from "./components/Summary";

import { movies } from "./constants/movies";
import { validateSurvey } from "./utils/validation";

const initialFormData = {
  name: "",
  email: "",
  movie: "",
  comment: "",
};

export default function App() {

  const [formData, setFormData] = useState(initialFormData);

  const [errors, setErrors] = useState({});

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateSurvey(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
  };

  const handleRestart = () => {
    setFormData(initialFormData);
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

        <div className="bg-gradient-to-r from-purple-700 to-indigo-600 p-10">

          <h1 className="text-4xl font-bold text-white">
            🎬 Movie Survey
          </h1>

        </div>

        {isSubmitted ? (
          <Summary
            data={formData}
            onRestart={handleRestart}
          />
        ) : (
          <SurveyForm
            formData={formData}
            errors={errors}
            movies={movies}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        )}

      </div>

    </div>
  );
}
