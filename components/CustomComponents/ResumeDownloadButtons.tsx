import React from "react";
import { Download, FileText } from "lucide-react";
import { resumeDocuments } from "../../lib/resume";

type Props = {
  variant?: "hero" | "mobile";
  onSelect?: () => void;
};

export default function ResumeDownloadButtons({
  variant = "hero",
  onSelect,
}: Props) {
  const isHero = variant === "hero";

  return (
    <div className={isHero ? "flex flex-col gap-3" : "flex flex-wrap justify-center gap-3"}>
      {isHero && (
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gray-500">
          Download as PDF
        </span>
      )}

      <div className={isHero ? "flex flex-wrap items-stretch gap-3" : "flex flex-wrap justify-center gap-3"}>
        {resumeDocuments.map((doc) => {
          const isPrimary = doc.id === "resume";

          if (isHero) {
            return (
              <a
                key={doc.id}
                href={doc.href}
                download={doc.downloadName}
                onClick={onSelect}
                className={`group flex items-center gap-3 rounded-sm border px-5 py-3 transition-all duration-300 ${
                  isPrimary
                    ? "border-AAsecondary bg-AAsecondary text-AAprimary shadow-[0_0_25px_-8px_#64ffda] hover:bg-AAsecondary/90"
                    : "border-AAsecondary/50 bg-AAprimary text-AAsecondary hover:border-AAsecondary hover:bg-ResumeButtonHover"
                }`}
              >
                <FileText className="h-5 w-5 shrink-0" />
                <span className="flex flex-col text-left leading-tight">
                  <span className="font-mono text-sm font-semibold">
                    {doc.label}
                  </span>
                  <span
                    className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${
                      isPrimary ? "text-AAprimary/70" : "text-gray-400"
                    }`}
                  >
                    {doc.meta}
                  </span>
                </span>
                <Download className="ml-2 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            );
          }

          return (
            <a
              key={doc.id}
              href={doc.href}
              download={doc.downloadName}
              onClick={onSelect}
              className={`flex items-center gap-2 rounded border px-5 py-2 text-xs font-Text2 transition-colors duration-300 sm:px-7 sm:py-3 ${
                isPrimary
                  ? "border-AAsecondary bg-AAsecondary text-AAprimary hover:bg-AAsecondary/90"
                  : "border-AAsecondary text-AAsecondary hover:bg-ResumeButtonHover"
              }`}
            >
              <span>{doc.shortLabel}</span>
              <Download className="h-3.5 w-3.5" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
