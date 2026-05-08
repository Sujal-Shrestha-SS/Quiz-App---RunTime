# RunTime – WebQuiz App

A web-based quiz application built with **React + Vite** that tests your knowledge of modern web development. Topics are unlocked sequentially, each question comes with a countdown timer, and your scores are tracked throughout the session.

![RunTime App](quiz-runtime/public/images/applogo.png)

---

## Features

- **Four quiz topics** – HTML, CSS, JavaScript, and React
- **Sequential topic unlocking** – complete HTML to unlock CSS, CSS to unlock JS, and so on
- **10-second countdown timer** per question — answer before time runs out
- **Timer expiry behaviour** — when time expires the correct answer is revealed, but it does not count toward your score
- **Score tracking** — your score for each topic is displayed on a completion screen after the last question
- **Try Again** — reset and retake any completed quiz at any time
- **Sidebar navigation** — visual indicator of locked / active / completed topics
- **Deployed on Netlify** — the `dist/` folder is production-ready with a `netlify.toml` config included

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| React Router DOM v7 | Client-side routing (`/quiz/:topic`) |
| Styled Components v6 | Component-scoped CSS-in-JS styling |
| Vite 7 | Build tool and dev server |
| ESLint | Linting |

---

## Project Structure

```
quiz-runtime/
├── public/
│   └── images/          # Topic logos (HTML, CSS, JS, React, app logo)
├── src/
│   ├── components/
│   │   ├── HomePage.jsx       # Landing page with app description
│   │   ├── LogoHeader.jsx     # Countdown timer header
│   │   ├── NavigateQuiz.jsx   # Previous / Next navigation buttons
│   │   ├── Options.jsx        # Answer option buttons with correct/wrong feedback
│   │   ├── QuizBlock.jsx      # Core quiz logic and layout
│   │   ├── ScoreCircle.jsx    # Animated score display on completion
│   │   └── Sidebar.jsx        # Topic navigation sidebar with lock states
│   ├── data/
│   │   ├── htmlQuestions.js
│   │   ├── cssQuestions.js
│   │   ├── jsQuestions.js
│   │   ├── reactQuestions.js
│   │   └── questions.js       # Aggregates all topic question sets
│   ├── App.jsx                # Root component — router + shared state
│   ├── main.jsx               # React entry point
│   └── index.css
├── dist/                      # Production build output
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/quiz-app-runtime.git
cd quiz-app-runtime/quiz-runtime

# Install dependencies
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

The production-ready files are output to `dist/`.

### Preview the Production Build

```bash
npm run preview
```

---

## How to Play

1. Open the app — you land on the **Home** page with a brief guide.
2. Click **Go To Quiz** to start with **HTML** (always unlocked).
3. Read each question. You have **10 seconds** to select an answer.
   - If you answer in time: the correct/incorrect answer is highlighted.
   - If time runs out: the correct answer is shown, but **no point is awarded**.
4. Click **Next** to advance. Click **Prev** to review answered questions.
5. After the last question, your **score is displayed**. You can click **Try Again** to reset that topic.
6. Completing a topic **unlocks the next one** in the sidebar (CSS → JS → React).

---

## Deployment

The project is configured for **Netlify** out of the box. A `netlify.toml` inside `public/` (copied to `dist/` on build) handles SPA redirect rules so React Router works on direct URL access.

To deploy manually:
1. Run `npm run build`
2. Drag and drop the `dist/` folder into [Netlify Drop](https://app.netlify.com/drop), or connect your GitHub repo and set the build command to `npm run build` and publish directory to `dist`.

---

## Adding More Questions

Question data lives in `src/data/`. Each file exports an array of question objects:

```js
// Example: src/data/htmlQuestions.js
export default [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", ...],
    answer: "Hyper Text Markup Language"
  },
  // ...
]
```

To add a new topic, create a new questions file, import it in `src/data/questions.js`, add a route/nav item in `Sidebar.jsx`, and update the lock logic accordingly.

---

## License

This project is open source. Feel free to fork, modify, and build on it.