# AI HireMate — Frontend (React & Vite)

AI HireMate is an AI-powered company-specific hiring simulator designed to help students and job seekers prepare for real recruitment processes through multi-round interactive simulations.

This repository contains the complete modern frontend web application built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

## 🌟 Key Features

- **Company & Job Role Selection**: Explore companies (Amazon, Google, TCS, Microsoft, Accenture, etc.) with simulated recruitment funnels, sectional cutoffs, and difficulty tiers.
- **5-Stage Interactive Recruitment Journey**:
  1. **Online Assessment (OA)**: Timed aptitude, logical reasoning, and programming fundamentals with interactive question palette.
  2. **Hands-on Coding Round**: Real multi-language code runner (C++, C, Java, Python, JavaScript) with live test execution, hidden test cases, and asymptotic complexity analysis.
  3. **Group Discussion (GD)**: Simulated AI peer candidates (Arjun, Priya) with speech transcription and multi-dimensional NLP rubric evaluation.
  4. **Adaptive Technical Interview**: Dynamic question progression and **PDF / text resume parsing** tailoring deep-dive technical questions to candidate projects and tech stacks.
  5. **HR & STAR Behavioral Interview**: Situational questions with STAR (Situation, Task, Action, Result) component detection and communication analysis.
- **Executive Administration Console (`/admin`)**:
  - Review live candidate feedbacks with ratings and categories.
  - Multi-round company & recruitment pipeline creator with duration and cutoff configuration.
  - Question bank manager and candidate analytics directory.
- **Interactive Feedback System**: Embedded in the footer allowing candidates to share reviews stored directly in PostgreSQL.

## 🛠️ Tech Stack

- **Framework**: React 18, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (v6)
- **Icons**: Lucide React
- **HTTP Client**: Axios with JWT authentication interceptors
- **Visualizations**: Recharts / SVG Radar Analytics

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation & Run

1. Clone this repository:
   ```bash
   git clone https://github.com/Sowmya-257/ai-frontend.git
   cd ai-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The application will be live at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

---
*Built with ❤️ for campus placements and technical interview preparation.*
