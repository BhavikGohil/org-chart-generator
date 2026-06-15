"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

export const STEPS = [
  { id: 1, label: "Company Info",     description: "Logo & name"     },
  { id: 2, label: "Employee Photos",  description: "Upload photos"   },
  { id: 3, label: "Excel Upload",     description: "Employee data"   },
  { id: 4, label: "Preview",          description: "Review all data" },
  { id: 5, label: "Generate PDF",     description: "Export report"   },
] as const;

interface Props {
  currentStep: number;
  onStepClick: (step: number) => void;
}

export default function WizardStepper({ currentStep, onStepClick }: Props) {
  const progress = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="w-full space-y-4 px-6 pt-6 pb-4 border-b bg-card">
      {/* Step indicators */}
      <div className="flex items-center justify-between relative">
        {/* Connecting line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-border mx-10" />

        {STEPS.map((step, idx) => {
          const done    = step.id < currentStep;
          const active  = step.id === currentStep;
          const canClick = step.id <= currentStep;

          return (
            <div
              key={step.id}
              className="relative z-10 flex flex-col items-center gap-2"
            >
              <button
                onClick={() => canClick && onStepClick(step.id)}
                disabled={!canClick}
                className={cn(
                  "flex size-10 items-center justify-center rounded-full border-2 text-sm font-bold transition-all",
                  done  && "border-primary bg-primary text-primary-foreground",
                  active && "border-primary bg-background text-primary ring-4 ring-primary/20",
                  !done && !active && "border-border bg-background text-muted-foreground",
                  canClick && "cursor-pointer hover:scale-105",
                )}
              >
                {done ? <Check className="size-4" /> : idx + 1}
              </button>
              <div className="text-center hidden sm:block">
                <p className={cn("text-xs font-semibold", active ? "text-primary" : done ? "text-foreground" : "text-muted-foreground")}>
                  {step.label}
                </p>
                <p className="text-[10px] text-muted-foreground">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress bar + percentage */}
      <div className="flex items-center gap-3">
        <Progress value={progress} className="flex-1 h-2" />
        <span className="text-xs font-semibold text-primary w-10 text-right">{Math.round(progress)}%</span>
      </div>
    </div>
  );
}
