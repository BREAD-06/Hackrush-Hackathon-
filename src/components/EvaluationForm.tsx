import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface Question {
  id: string;
  type: "multiple-choice" | "short-text";
  question: string;
  options?: string[];
}

interface EvaluationFormProps {
  questions: Question[];
  onSubmit: (answers: Record<string, string>) => void;
  className?: string;
}

export function EvaluationForm({ questions, onSubmit, className }: EvaluationFormProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    onSubmit(answers);
  };

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const hasAnswer = answers[currentQuestion.id];

  return (
    <div className={cn("space-y-6", className)}>
      <Card className="glass-card animate-fade-in-up border-0">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">
            Question {currentQuestionIndex + 1} of {questions.length}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-foreground text-base leading-relaxed">
            {currentQuestion.question}
          </p>

          {currentQuestion.type === "multiple-choice" && currentQuestion.options && (
            <RadioGroup
              value={answers[currentQuestion.id] || ""}
              onValueChange={(value) => handleAnswer(currentQuestion.id, value)}
              className="space-y-3"
            >
              {currentQuestion.options.map((option, index) => (
                <div
                  key={option}
                  className={cn(
                    "flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 hover:bg-surface/50",
                    `animate-fade-in-up stagger-${index + 1}`
                  )}
                >
                  <RadioGroupItem
                    value={option}
                    id={`${currentQuestion.id}-${option}`}
                    className="text-primary border-2"
                  />
                  <Label
                    htmlFor={`${currentQuestion.id}-${option}`}
                    className="text-foreground cursor-pointer flex-1 font-medium"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}

          {currentQuestion.type === "short-text" && (
            <Textarea
              placeholder="Type your answer here... (optional)"
              value={answers[currentQuestion.id] || ""}
              onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
              className="glass-surface border-muted focus:border-primary focus-ring"
              rows={4}
            />
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={previousQuestion}
          disabled={currentQuestionIndex === 0}
          className="glass-surface interactive-scale focus-ring"
        >
          Previous
        </Button>

        {isLastQuestion ? (
          <Button
            onClick={handleSubmit}
            disabled={!hasAnswer && currentQuestion.type === "multiple-choice"}
            className="bg-gradient-primary hover:opacity-90 interactive-scale focus-ring shadow-glow"
          >
            Get Results
          </Button>
        ) : (
          <Button
            onClick={nextQuestion}
            disabled={!hasAnswer && currentQuestion.type === "multiple-choice"}
            className="bg-gradient-primary hover:opacity-90 interactive-scale focus-ring shadow-glow"
          >
            Next
          </Button>
        )}
      </div>
    </div>
  );
}