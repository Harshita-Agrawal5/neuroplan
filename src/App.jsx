import { useState } from "react";
import { COLORS } from "./theme";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import TestPage from "./pages/TestPage";
import ResultsPage from "./pages/ResultsPage";
import AboutPage from "./pages/AboutPage";
import { generateBankTest, generateTest } from "./lib/questionGeneration";
import { scoreTest } from "./lib/scoring";

export default function App() {
  const [page, setPage] = useState("home"); // home | test | results | about
  const [questions, setQuestions] = useState(() => generateBankTest());
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [studentName, setStudentName] = useState("");
  const [nameAsked, setNameAsked] = useState(false);
  const [regenerating, setRegenerating] = useState(false);

  const handleAnswer = (qid, key) => {
    setAnswers((prev) => {
      const next = { ...prev };
      if (key === null) {
        delete next[qid];
      } else {
        next[qid] = key;
      }
      return next;
    });
  };

  const handleRegenerate = async (useAI = true) => {
    setRegenerating(true);
    try {
      const next = await generateTest(useAI);
      setQuestions(next);
      setAnswers({});
    } finally {
      setRegenerating(false);
    }
  };

  const handleSubmit = () => {
    if (!nameAsked) {
      const name = window.prompt("What's your name? We'll personalise your results.", "");
      setStudentName(name ? name.trim() : "");
      setNameAsked(true);
    }
    const scored = scoreTest(questions, answers);
    setResult(scored);
    setPage("results");
  };

  const handleRetake = async (useAI = true) => {
    setRegenerating(true);
    try {
      const next = await generateTest(useAI);
      setQuestions(next);
      setAnswers({});
      setResult(null);
      setNameAsked(false);
      setPage("test");
    } finally {
      setRegenerating(false);
    }
  };

  const handleStart = async () => {
    // Show the bank-based test instantly so the student isn't blocked,
    // then upgrade to fresh AI-generated questions in the background.
    setQuestions(generateBankTest());
    setAnswers({});
    setPage("test");
    setRegenerating(true);
    try {
      const next = await generateTest(true);
      setQuestions(next);
      setAnswers({});
    } finally {
      setRegenerating(false);
    }
  };

  const goHome = () => setPage("home");

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      <NavBar page={page === "results" ? "test" : page} setPage={setPage} onHomeClick={goHome} />
      {page === "home" && <HomePage onStart={handleStart} />}
      {page === "test" && (
        <TestPage
          questions={questions}
          answers={answers}
          onAnswer={handleAnswer}
          onRegenerate={handleRegenerate}
          regenerating={regenerating}
          onSubmit={handleSubmit}
        />
      )}
      {page === "results" && result && (
        <ResultsPage result={result} studentName={studentName} onRetake={handleRetake} regenerating={regenerating} />
      )}
      {page === "about" && <AboutPage />}
    </div>
  );
}
