import { Download } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls";
import { useResumeUrl } from "./resumeFile";

const Resume = () => {
  const resumeUrl = useResumeUrl();
  return (
  <>
    <div id="window-header">
      <WindowControls target="resume" />
      <h2>Resume.pdf</h2>

      <a
        href={resumeUrl ?? undefined}
        download="Kobe-Genfi-Resume.pdf"
        className="cursor-pointer"
        title="Download resume"
      >
        <Download className="icon" />
      </a>
    </div>

    {resumeUrl && (
    <Document className="resume-pdf" file={resumeUrl}>
      <Page pageNumber={1} renderTextLayer renderAnnotationLayer />
    </Document>
    )}
  </>
  );
};

const ResumeWindow = WindowWrapper(Resume, "resume");

export default ResumeWindow;
