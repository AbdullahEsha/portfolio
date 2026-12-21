export type ResumeDocument = {
  id: "resume" | "cv";
  label: string;
  shortLabel: string;
  description: string;
  meta: string;
  href: string;
  downloadName: string;
};

export const resumeDocuments: ResumeDocument[] = [
  {
    id: "resume",
    label: "Resume",
    shortLabel: "Resume",
    description: "Concise one-page overview",
    meta: "1 page · PDF",
    href: "/resume.pdf",
    downloadName: "Abdullah-Esha-Resume.pdf",
  },
  {
    id: "cv",
    label: "Curriculum Vitae",
    shortLabel: "CV",
    description: "Full career history & details",
    meta: "2 pages · PDF",
    href: "/cv.pdf",
    downloadName: "Abdullah-Esha-CV.pdf",
  },
];
