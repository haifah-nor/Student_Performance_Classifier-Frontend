import { useState } from 'react';
import '../styles/pages/Predict.css';

const DEFAULTS = {
  school: "GP", sex: "F", age: 17, address: "U", famsize: "GT3",
  Pstatus: "T", Medu: 2, Fedu: 2, Mjob: "other", Fjob: "other",
  reason: "course", guardian: "mother", traveltime: 1, studytime: 2,
  failures: 0, schoolsup: "no", famsup: "yes", paid: "no",
  activities: "no", nursery: "yes", higher: "yes", internet: "yes",
  romantic: "no", famrel: 4, freetime: 3, goout: 3,
  Dalc: 1, Walc: 1, health: 3, absences: 0,
};

const OPTIONS = {
  school: ["GP", "MS"],
  sex: ["F", "M"],
  address: ["U", "R"],
  famsize: ["GT3", "LE3"],
  Pstatus: ["T", "A"],
  Mjob: ["at_home", "health", "other", "services", "teacher"],
  Fjob: ["at_home", "health", "other", "services", "teacher"],
  reason: ["course", "home", "other", "reputation"],
  guardian: ["father", "mother", "other"],
  schoolsup: ["no", "yes"],
  famsup: ["no", "yes"],
  paid: ["no", "yes"],
  activities: ["no", "yes"],
  nursery: ["no", "yes"],
  higher: ["no", "yes"],
  internet: ["no", "yes"],
  romantic: ["no", "yes"],
};

const FIELD_LABELS = {
  school: "School", sex: "Sex", age: "Age", address: "Address",
  famsize: "Family Size", Pstatus: "Parent Status", Medu: "Mother's Education (0-4)",
  Fedu: "Father's Education (0-4)", Mjob: "Mother's Job", Fjob: "Father's Job",
  reason: "Reason for Choosing School", guardian: "Guardian", traveltime: "Travel Time (1-4)",
  studytime: "Study Time (1-4)", failures: "Past Failures", schoolsup: "School Support",
  famsup: "Family Support", paid: "Extra Paid Classes", activities: "Extra Activities",
  nursery: "Attended Nursery", higher: "Wants Higher Education", internet: "Internet Access",
  romantic: "In a Relationship", famrel: "Family Relationship (1-5)",
  freetime: "Free Time (1-5)", goout: "Goes Out (1-5)",
  Dalc: "Weekday Alcohol (1-5)", Walc: "Weekend Alcohol (1-5)",
  health: "Health Status (1-5)", absences: "Number of Absences",
};

const FIELD_HELPERS = {
  school: "Choose the school the student attends. GP and MS are the school codes in the dataset.",
  sex: "Self-reported gender category for the student.",
  age: "Age in years.",
  address: "Whether the student lives in an urban (U) or rural (R) area.",
  famsize: "Family size, grouped as greater than three household members (GT3) or three or fewer (LE3).",
  Pstatus: "Parental cohabitation status: together (T) or apart (A).",
  Medu: "Mother's education level from 0 (none) to 4 (higher education).",
  Fedu: "Father's education level from 0 (none) to 4 (higher education).",
  Mjob: "Mother's main job type.",
  Fjob: "Father's main job type.",
  reason: "Main reason the student chose this school.",
  guardian: "Primary guardian listed for the student.",
  traveltime: "Typical travel time to school from 1 (under 15 min) to 4 (over 1 hour).",
  studytime: "Weekly study time on a 1 to 4 scale, with higher meaning more study hours.",
  failures: "Number of past class failures.",
  schoolsup: "Whether the student receives extra school support.",
  famsup: "Whether the family provides extra support at home.",
  paid: "Whether the student takes extra paid classes outside school.",
  activities: "Whether the student participates in extracurricular activities.",
  nursery: "Whether the student attended nursery school.",
  higher: "Whether the student plans to pursue higher education.",
  internet: "Whether the student has home internet access.",
  romantic: "Whether the student is currently in a romantic relationship.",
  famrel: "Quality of family relationships on a 1 to 5 scale, where 5 is very strong.",
  freetime: "How much free time the student has after school, from 1 (very little) to 5 (a lot).",
  goout: "How often the student goes out with friends, from 1 (rarely) to 5 (very often).",
  Dalc: "Weekday alcohol use on a 1 to 5 scale, where 1 is never and 5 is very often.",
  Walc: "Weekend alcohol use on a 1 to 5 scale, where 1 is never and 5 is very often.",
  health: "Overall health status on a 1 to 5 scale, where 5 is excellent.",
  absences: "Number of school absences recorded.",
};

const formatOptionLabel = (value) => String(value).replace(/_/g, ' ').toLowerCase().replace(/^./, (char) => char.toUpperCase());

const SECTIONS = [
  { title: "School Info", fields: ["school", "sex", "age", "address", "reason"] },
  { title: "Family Background", fields: ["famsize", "Pstatus", "Medu", "Fedu", "Mjob", "Fjob", "guardian", "famsup", "famrel"] },
  { title: "Academic Profile", fields: ["traveltime", "studytime", "failures", "schoolsup", "paid", "activities", "nursery", "higher"] },
  { title: "Lifestyle", fields: ["internet", "romantic", "freetime", "goout", "Dalc", "Walc", "health", "absences"] },
];

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function Predict() {
  const [form, setForm] = useState(DEFAULTS);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: (name === 'age' || name === 'Medu' || name === 'Fedu' || 
               name === 'traveltime' || name === 'studytime' || name === 'failures' ||
               name === 'famrel' || name === 'freetime' || name === 'goout' ||
               name === 'Dalc' || name === 'Walc' || name === 'health' || name === 'absences')
               ? (value === '' ? 0 : Number(value))
               : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Prediction failed.");
      }
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(DEFAULTS);
    setResult(null);
    setError(null);
  };

  return (
    <div className="predict">
      <div className="predict-header">
        <h1>Student Performance Prediction</h1>
        <p>Fill in the student details below to receive a Pass/Fail prediction.</p>
        <div className="info-banner">
          All fields are pre-filled with average values. Adjust them for a more accurate prediction.
        </div>
      </div>

      <form onSubmit={handleSubmit} className="predict-form">
        {SECTIONS.map((section) => (
          <div key={section.title} className="form-section">
            <h2 className="section-title">{section.title}</h2>
            <div className="form-grid">
              {section.fields.map((field) => (
                <div key={field} className="form-group">
                  <label htmlFor={field}>{FIELD_LABELS[field]}</label>
                  {OPTIONS[field] ? (
                    <select
                      id={field}
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      aria-describedby={`${field}-help`}
                    >
                      {OPTIONS[field].map((opt) => (
                        <option key={opt} value={opt}>{formatOptionLabel(opt)}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={field}
                      type="number"
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      min={0}
                      max={field === 'age' ? 100 : field === 'absences' ? 100 : 5}
                      step={1}
                      aria-describedby={`${field}-help`}
                    />
                  )}
                  <p id={`${field}-help`} className="field-help">{FIELD_HELPERS[field]}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Predicting..." : "Predict Performance →"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            Reset to Defaults
          </button>
        </div>
      </form>

      {error && (
        <div className="result-card error-card">
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className={`result-card ${result.prediction_label === "Pass" ? "pass-card" : "fail-card"}`}>
          <h2>Prediction Result</h2>
          <div className="result-label">{result.prediction_label === "Pass" ? "Pass" : "Fail"}</div>
          <div className="result-probabilities">
            <div className="prob-item">
              <span>Fail Probability</span>
              <div className="prob-bar">
                <div className="prob-fill fail-fill" style={{ width: `${(result.probability[0] * 100).toFixed(1)}%` }} />
              </div>
              <span>{(result.probability[0] * 100).toFixed(1)}%</span>
            </div>
            <div className="prob-item">
              <span>Pass Probability</span>
              <div className="prob-bar">
                <div className="prob-fill pass-fill" style={{ width: `${(result.probability[1] * 100).toFixed(1)}%` }} />
              </div>
              <span>{(result.probability[1] * 100).toFixed(1)}%</span>
            </div>
          </div>
          <p className="result-disclaimer">
            This prediction is a guide only. The model has low recall (23%) for Fail cases and may miss at-risk students.
          </p>
        </div>
      )}
    </div>
  );
}