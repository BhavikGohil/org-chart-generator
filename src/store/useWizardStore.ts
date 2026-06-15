import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Employee } from "@/src/types/employee";

interface WizardStore {
  // Navigation
  step: number;

  // Step 1 – Company Info
  companyName: string;
  logoUrl: string;

  // Step 2 – Photos
  uploadedPhotoNames: string[];

  // Step 3 – Excel
  employees: Employee[];
  excelFileName: string;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setCompanyInfo: (name: string, logoUrl: string) => void;
  setLogoUrl: (url: string) => void;
  addPhotoNames: (names: string[]) => void;
  removePhotoName: (name: string) => void;
  setEmployees: (employees: Employee[], fileName: string) => void;
  reset: () => void;
}

const normalize = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();

export const useWizardStore = create<WizardStore>()(
  persist(
    (set) => ({
      step: 1,
      companyName: "",
      logoUrl: "/logo.png",
      uploadedPhotoNames: [],
      employees: [],
      excelFileName: "",

      setStep: (step) => set({ step }),
      nextStep: () => set((s) => ({ step: Math.min(s.step + 1, 5) })),
      prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 1) })),

      setCompanyInfo: (name, logoUrl) => set({ companyName: name, logoUrl }),
      setLogoUrl: (url) => set({ logoUrl: url }),

      addPhotoNames: (names) =>
        set((s) => ({
          uploadedPhotoNames: [
            ...new Set([...s.uploadedPhotoNames, ...names.map(normalize)]),
          ],
        })),

      removePhotoName: (name) =>
        set((s) => ({
          uploadedPhotoNames: s.uploadedPhotoNames.filter(
            (n) => n !== normalize(name)
          ),
        })),

      setEmployees: (employees, fileName) =>
        set({ employees, excelFileName: fileName }),

      reset: () =>
        set({
          step: 1,
          companyName: "",
          logoUrl: "/logo.png",
          uploadedPhotoNames: [],
          employees: [],
          excelFileName: "",
        }),
    }),
    { name: "org-chart-wizard" }
  )
);

/** Derived helper – call inside a component */
export function getMissingPhotos(
  employees: Employee[],
  uploadedPhotoNames: string[]
): Employee[] {
  return employees.filter(
    (emp) => !uploadedPhotoNames.includes(normalize(emp.name))
  );
}
