import { cn } from "@/lib/utils";

interface ProgressStepperProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

export function ProgressStepper({ steps, currentStep, className }: ProgressStepperProps) {
  return (
    <div className={cn("flex items-center justify-between mb-8", className)}>
      {steps.map((step, index) => (
        <div key={step} className="flex items-center">
          <div className="flex items-center">
            <div
              className={cn(
                "flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-all duration-300",
                index <= currentStep
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "glass-surface text-muted-foreground"
              )}
            >
              {index + 1}
            </div>
            <span
              className={cn(
                "ml-2 text-sm font-medium transition-colors duration-300",
                index <= currentStep ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {step}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                "w-12 h-0.5 mx-4 transition-all duration-300",
                index < currentStep ? "bg-gradient-primary" : "bg-muted"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}