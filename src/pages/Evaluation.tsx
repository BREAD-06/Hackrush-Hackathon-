import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ProgressStepper } from "@/components/ProgressStepper";
import { EvaluationForm } from "@/components/EvaluationForm";
import { Navigation } from "@/components/Navigation";
import readingAssessment from "@/assets/reading-assessment.png";

const questions = [
  {
    id: "q1",
    type: "multiple-choice" as const,
    question: "Do you often find it hard to recognise words even after practice?",
    options: ["Often", "Sometimes", "Rarely", "Never"],
  },
  {
    id: "q2",
    type: "multiple-choice" as const,
    question: "Do letters or words appear to move, jump, or blur while reading?",
    options: ["Often", "Sometimes", "Rarely", "Never"],
  },
  {
    id: "q3",
    type: "multiple-choice" as const,
    question: "Do you reverse letters (b/d, p/q) frequently when writing or reading?",
    options: ["Often", "Sometimes", "Rarely", "Never"],
  },
  {
    id: "q4",
    type: "short-text" as const,
    question: "Any specific reading difficulty you notice? (optional)",
  },
];

const Evaluation = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleGetStarted = () => {
    setShowForm(true);
    setCurrentStep(1);
  };

  const handleSubmit = (answers: Record<string, string>) => {
    // Calculate dyslexia score
    let score = 0;
    if (answers.q1 === "Often") score += 2;
    else if (answers.q1 === "Sometimes") score += 1;
    
    if (answers.q2 === "Often") score += 2;
    else if (answers.q2 === "Sometimes") score += 1;
    
    if (answers.q3 === "Often") score += 2;
    else if (answers.q3 === "Sometimes") score += 1;

    const dyslexiaFlag = score >= 3;
    
    // Store results in localStorage (would be API call in real app)
    localStorage.setItem("plp_evaluation", JSON.stringify({
      answers,
      dyslexiaFlag,
      score,
      timestamp: new Date().toISOString(),
    }));

    setCurrentStep(2);
    
    // Show success popup if risk is low, otherwise navigate to learning
    if (score < 3) {
      setShowSuccessPopup(true);
    } else {
      setTimeout(() => {
        navigate(`/learning?dyslexia=${dyslexiaFlag}`);
      }, 2000);
    }
  };

  const handleStartPractice = () => {
    setShowSuccessPopup(false);
    navigate(`/learning?dyslexia=false`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="w-full max-w-4xl">
        <ProgressStepper 
          steps={["Intro", "Questions", "Result"]} 
          currentStep={currentStep}
          className="mb-8"
        />

        {!showForm ? (
          <Card className="glass-card border-0 animate-scale-in">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto mb-6 w-32 h-32 relative">
                <img 
                  src={readingAssessment} 
                  alt="Reading assessment illustration"
                  className="w-full h-full object-contain animate-glow-pulse"
                />
              </div>
              <CardTitle className="text-3xl font-bold text-foreground mb-2">
                Welcome — let's get started
              </CardTitle>
              <p className="text-lg text-foreground-muted">
                A 3-minute evaluation to understand reading patterns. This helps tailor the learning path.
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <button
                onClick={handleGetStarted}
                className="bg-gradient-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold text-lg interactive-scale focus-ring shadow-glow hover:opacity-90 transition-all duration-300"
              >
                Start Evaluation
              </button>
              
              <p className="text-sm text-muted-foreground mt-6">
                This evaluation is a guideline. A clinical diagnosis should be by a professional.
              </p>
            </CardContent>
          </Card>
        ) : (
          <EvaluationForm
            questions={questions}
            onSubmit={handleSubmit}
            className="animate-slide-in-right"
          />
        )}
      </div>
      
      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <Card className="glass-card border-0 max-w-md w-full animate-scale-in">
            <CardHeader className="text-center pb-4">
              <div className="text-6xl mb-4">✅</div>
              <CardTitle className="text-2xl font-bold text-success mb-2">
                Great News!
              </CardTitle>
              <p className="text-foreground-muted">
                You do not show strong indicators of dyslexia. Keep practicing to further improve your skills!
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <Button 
                onClick={handleStartPractice}
                size="lg"
                className="bg-gradient-to-r from-success to-accent text-white hover:opacity-90 transition-all duration-300 shadow-glow"
              >
                Start Optional Practice
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
      
      <Navigation />
    </div>
  );
};

export default Evaluation;