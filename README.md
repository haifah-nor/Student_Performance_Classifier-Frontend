# EduLens Frontend

React + Vite frontend for the EduLens student performance prediction app.

## Features
- Home page with product overview.
- Prediction form with human-friendly labels and explanatory help text.
- About page showing model metrics and class performance.
- Dark/light theme toggle.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Environment
- The frontend expects the backend to run locally at `http://127.0.0.1:8000` by default.
- If your backend runs elsewhere, set `VITE_API_URL` before starting the app.

## Project Notes
- Uses React Router for page navigation.
- Uses Vite for fast local development and production builds.
- Styles are organized under `src/styles/`.
