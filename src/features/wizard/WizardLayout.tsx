"use client";

import { useWizardStore } from "@/src/store/useWizardStore";
import AppHeader from "@/src/components/AppHeader";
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


  const canNext = () => {
    if (step === 1) return companyName.trim().length > 0;
    if (step === 3) return employees.length > 0;
    return true;
  };

  const StepComponent = STEP_COMPONENTS[step - 1];

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <AppHeader subtitle={STEPS[step - 1].label} />

      {/* Stepper */}
      <WizardStepper currentStep={step} onStepClick={setStep} />

      {/* Step content */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full px-4 sm:px-6 py-8">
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
