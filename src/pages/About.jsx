import { useState, useEffect } from 'react';
import '../styles/pages/About.css';

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function About() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/metrics`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch metrics');
        return res.json();
      })
      .then(data => {
        setMetrics(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="about">
      <div className="about-header">
        <h1>About the Model</h1>
        <p>Understanding how the prediction system works and its performance metrics</p>
      </div>

      <div className="model-section">
        <h2>Model Architecture</h2>
        <div className="model-cards">
          <div className="model-card">
            <h3>Algorithm</h3>
            <p>Support Vector Machine (SVM) with RBF kernel, optimized for F1-Score</p>
          </div>
          <div className="model-card">
            <h3>Dataset</h3>
            <p>UCI Student Performance Dataset - 314 student records from two Portuguese schools</p>
          </div>
          <div className="model-card">
            <h3>Features</h3>
            <p>30+ features covering demographic, social, academic, and lifestyle factors</p>
          </div>
          <div className="model-card">
            <h3>Target</h3>
            <p>Binary classification: Pass (G3 ≥ 10) vs Fail (G3 &lt; 10)</p>
          </div>
        </div>
      </div>

      <div className="metrics-section">
        <h2>Performance Metrics</h2>
        {loading && <div className="loading">Loading metrics...</div>}
        {error && <div className="error-message">Error: {error}. Make sure the backend server is running.</div>}
        {metrics && (
          <>
            <div className="metrics-grid">
              <div className="metric-card">
                <span className="metric-value">{metrics.accuracy}</span>
                <span className="metric-label">Accuracy</span>
              </div>
              <div className="metric-card">
                <span className="metric-value">{metrics.f1_score}</span>
                <span className="metric-label">F1 Score</span>
              </div>
              <div className="metric-card">
                <span className="metric-value">{metrics.precision}</span>
                <span className="metric-label">Precision</span>
              </div>
              <div className="metric-card">
                <span className="metric-value">{metrics.recall}</span>
                <span className="metric-label">Recall</span>
              </div>
            </div>

            <div className="class-report">
              <h3>Class-wise Performance</h3>
              <div className="class-table">
                <div className="class-table-header">
                  <span>Class</span>
                  <span>Precision</span>
                  <span>Recall</span>
                  <span>F1-Score</span>
                  <span>Support</span>
                </div>
                <div className="class-table-row">
                  <span>Fail</span>
                  <span>{metrics.class_report.Fail.precision}</span>
                  <span className="warning">{metrics.class_report.Fail.recall}</span>
                  <span>{metrics.class_report.Fail.f1_score}</span>
                  <span>{metrics.class_report.Fail.support}</span>
                </div>
                <div className="class-table-row">
                  <span>Pass</span>
                  <span>{metrics.class_report.Pass.precision}</span>
                  <span>{metrics.class_report.Pass.recall}</span>
                  <span>{metrics.class_report.Pass.f1_score}</span>
                  <span>{metrics.class_report.Pass.support}</span>
                </div>
              </div>
            </div>

            <div className="warning-note">
              <strong>Important Limitation:</strong> {metrics.note}
            </div>
          </>
        )}
      </div>

      <div className="features-list-section">
        <h2>Input Features</h2>
        <div className="features-grid">
          <div className="feature-category">
            <h3>Demographic</h3>
            <ul>
              <li>School (GP/MS)</li>
              <li>Sex (M/F)</li>
              <li>Age</li>
              <li>Address (Urban/Rural)</li>
              <li>Family size</li>
            </ul>
          </div>
          <div className="feature-category">
            <h3>Family & Education</h3>
            <ul>
              <li>Parent education level</li>
              <li>Parent job type</li>
              <li>Parent cohabitation status</li>
              <li>Family relationship quality</li>
              <li>Family educational support</li>
            </ul>
          </div>
          <div className="feature-category">
            <h3>Academic</h3>
            <ul>
              <li>Past failures</li>
              <li>Study time</li>
              <li>Travel time to school</li>
              <li>Extra paid classes</li>
              <li>School support</li>
              <li>Desire for higher education</li>
            </ul>
          </div>
          <div className="feature-category">
            <h3>Lifestyle</h3>
            <ul>
              <li>Alcohol consumption</li>
              <li>Going out frequency</li>
              <li>Free time after school</li>
              <li>Health status</li>
              <li>Internet access</li>
              <li>Relationship status</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}