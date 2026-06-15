"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  step: number;
  totalSteps: number;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export default function WizardNavigation({ step, totalSteps, canNext, onPrev, onNext }: Props) {
  return (
    <footer className="sticky bottom-0 z-20 border-t bg-card px-6 py-4 flex items-center justify-between">
      <Button
        variant="outline"
        onClick={onPrev}
        disabled={step === 1}
        size="lg"
      >
        <ChevronLeft className="size-4" />
        Previous
      </Button>

      <span className="text-sm text-muted-foreground">
        Step {step} of {totalSteps}
      </span>

      {step < totalSteps ? (
        <Button onClick={onNext} disabled={!canNext} size="lg">
          Next
          <ChevronRight className="size-4" />
        </Button>
      ) : (
        <div className="w-[110px]" /> // spacer to keep layout balanced on last step
      )}
    </footer>
  );
}
