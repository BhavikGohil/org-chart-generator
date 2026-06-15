import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Employee } from "@/src/types/employee";

export interface PhotoEntry {
  name: string;      // normalized employee name (lowercase, single spaces)
  dataUrl: string;   // compressed base64 JPEG data URL
}

interface WizardStore {
  step: number;

  // Step 1
  companyName: string;
  logoDataUrl: string;   // base64 PNG data URL (small, safe in localStorage)

  // Step 2
  photos: PhotoEntry[];  // compressed photos stored entirely client-side

  // Step 3
  employees: Employee[];
  excelFileName: string;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setCompanyName: (name: string) => void;
  setLogoDataUrl: (url: string) => void;
  addPhotos: (photos: PhotoEntry[]) => void;
  removePhoto: (name: string) => void;
  setEmployees: (employees: Employee[], fileName: string) => void;
  reset: () => void;
}

const norm = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();

export const useWizardStore = create<WizardStore>()(
  persist(
    (set) => ({
      step: 1,
      companyName: "",
      logoDataUrl: "",
      photos: [],
      employees: [],
      excelFileName: "",

      setStep:        (step) => set({ step }),
      nextStep:       ()     => set((s) => ({ step: Math.min(s.step + 1, 5) })),
      prevStep:       ()     => set((s) => ({ step: Math.max(s.step - 1, 1) })),
      setCompanyName: (name) => set({ companyName: name }),
      setLogoDataUrl: (url)  => set({ logoDataUrl: url }),

      addPhotos: (incoming) =>
        set((s) => {
          const map = new Map(s.photos.map((p) => [norm(p.name), p]));
          incoming.forEach((p) => map.set(norm(p.name), { ...p, name: norm(p.name) }));
          return { photos: Array.from(map.values()) };
        }),

      removePhoto: (name) =>
        set((s) => ({ photos: s.photos.filter((p) => p.name !== norm(name)) })),

      setEmployees: (employees, fileName) =>
        set({ employees, excelFileName: fileName }),

      reset: () =>
        set({
          step: 1,
          companyName: "",
          logoDataUrl: "",
          photos: [],
          employees: [],
          excelFileName: "",
        }),
    }),
    { name: "org-chart-wizard" }
  )
);

/** Returns employees who have no matching photo entry. */
export function getMissingPhotos(
  employees: Employee[],
  photos: PhotoEntry[]
): Employee[] {
  const have = new Set(photos.map((p) => norm(p.name)));
  return employees.filter((e) => !have.has(norm(e.name)));
}
