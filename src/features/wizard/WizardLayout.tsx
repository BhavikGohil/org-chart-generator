"use client";

import { useEffect } from "react";
import { useWizardStore } from "@/src/store/useWizardStore";
import WizardStepper, { STEPS } from "./WizardStepper";
import WizardNavigation from "./WizardNavigation";
import CompanyStep  from "@/src/features/company/CompanyStep";
import PhotosStep   from "@/src/features/photos/PhotosStep";
import ExcelStep    from "@/src/features/excel/ExcelStep";
import PreviewStep  from "@/src/features/preview/PreviewStep";
import PdfStep      from "@/src/features/pdf/PdfStep";

const STEP_COMPONENTS = [CompanyStep, PhotosStep, ExcelStep, PreviewStep, PdfStep];

export default function WizardLayout() {
  const { step, setStep, nextStep, prevStep, companyName, employees } = useWizardStore();

  // Sync server photos into store on first load
  useEffect(() => {
    fetch("/api/uploads/photos")
      .then((r) => r.json())
      .then((data: { names: string[] }) => {
        useWizardStore.getState().addPhotoNames(data.names);
      })
      .catch(() => {/* ignore */});
  }, []);

  const canNext = () => {
    if (step === 1) return companyName.trim().length > 0;
    if (step === 3) return employees.length > 0;
    return true;
  };

  const StepComponent = STEP_COMPONENTS[step - 1];

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      {/* Header */}
      <header className="bg-card border-b px-6 py-3 flex items-center gap-3 sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-xs font-bold text-primary-foreground">OC</span>
          </div>
          <div>
            <p className="text-sm font-bold leading-none">Org Chart Generator</p>
            <p className="text-[11px] text-muted-foreground">{STEPS[step - 1].label}</p>
          </div>
        </div>
      </header>

      {/* Stepper */}
      <WizardStepper currentStep={step} onStepClick={setStep} />

      {/* Step content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-41xl mx-auto px-4 py-8">
          <StepComponent />
        </div>
      </main>

      {/* Navigation */}
      <WizardNavigation
        step={step}
        totalSteps={STEPS.length}
        canNext={canNext()}
        onPrev={prevStep}
        onNext={nextStep}
      />
    </div>
  );
}
