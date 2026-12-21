import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, Eye, FileText } from "lucide-react";
import { resumeDocuments } from "../../../lib/resume";

export default function ResumeDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 whitespace-nowrap rounded-sm border border-AAsecondary px-3 py-2 text-AAsecondary transition-colors duration-300 hover:bg-ResumeButtonHover"
      >
        <Download className="hidden h-3.5 w-3.5 lg:block" />
        <span>Resume / CV</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Download resume or CV"
          className="absolute right-0 top-full z-30 mt-3 w-72 overflow-hidden rounded-md border border-AAsecondary/25 bg-AAtertiary p-1.5 font-sans shadow-2xl shadow-black/50"
        >
          <p className="px-3 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
            Download PDF
          </p>
          {resumeDocuments.map((doc) => (
            <div
              key={doc.id}
              className="flex items-stretch rounded-sm transition-colors duration-200 hover:bg-ResumeButtonHover"
            >
              <a
                href={doc.href}
                download={doc.downloadName}
                onClick={() => setOpen(false)}
                role="menuitem"
                className="flex flex-1 items-center gap-3 px-3 py-2.5 text-left"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-AAsecondary/30 bg-AAprimary text-AAsecondary">
                  <FileText className="h-4 w-4" />
                </span>
                <span className="flex flex-col">
                  <span className="font-mono text-xs font-semibold text-white">
                    {doc.label}
                  </span>
                  <span className="mt-0.5 text-[11px] text-gray-400">
                    {doc.description}
                  </span>
                </span>
                <Download className="ml-auto h-4 w-4 shrink-0 text-AAsecondary" />
              </a>
              <a
                href={doc.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                aria-label={`Preview ${doc.label}`}
                title={`Preview ${doc.label}`}
                className="flex items-center border-l border-AAsecondary/15 px-3 text-gray-400 transition-colors duration-200 hover:text-AAsecondary"
              >
                <Eye className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
