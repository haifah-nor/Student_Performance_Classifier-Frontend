import { Link } from 'react-router-dom';
import '../styles/pages/Home.css';

export default function Home() {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-badge">
          SVM-Powered Prediction
        </div>
        <h1 className="hero-title">
          Student Performance{' '}
          <span className="hero-accent">Predictor</span>
        </h1>
        <p className="hero-description">
          A machine learning web application that predicts whether a student from
          Gabriel Pereira (GP) or Mousinho da Silveira (MS) will{' '}
          <strong>Pass</strong> or <strong>Fail</strong> based on personal, social,
          and academic features.
        </p>
        <div className="hero-buttons">
          <Link to="/predict" className="btn btn-primary">
            Try Prediction →
          </Link>
          <Link to="/about" className="btn btn-secondary">
            View Metrics
          </Link>
        </div>
      </div>

      <div className="features-section">
        <div className="feature-card">
          <h3>SVM Model</h3>
          <p>Trained using Support Vector Machine optimized for F1-Score on the UCI Student Performance Dataset.</p>
        </div>
        <div className="feature-card">
          <h3>80.25% Accuracy</h3>
          <p>Model performance evaluated on 314 student records with detailed class-level metrics.</p>
        </div>
        <div className="feature-card">
          <h3>Real-Time Results</h3>
          <p>Get instant Pass/Fail predictions with confidence scores powered by a FastAPI backend.</p>
        </div>
        <div className="feature-card">
          <h3>GP & MS Schools</h3>
          <p>Applicable for students from Gabriel Pereira and Mousinho da Silveira Portuguese schools.</p>
        </div>
      </div>

      <div className="disclaimer-section">
        <p>Predictions are based on a Portuguese student dataset and should be used as a guide only, not a definitive academic assessment.</p>
      </div>
    </div>
  );
}