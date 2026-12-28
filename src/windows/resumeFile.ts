import { useEffect, useState } from "react";

// Kobe's real resume (kobe_for_wafer_2027.pdf) is stored base64-split in
// public/files/ because the GitHub connector cannot upload binary files.
// Decode it back to a PDF blob for react-pdf + download. Replace with a
// direct public/files/resume.pdf once a normal git push is available.
const PARTS = [
  "files/resume.b64.1.txt",
  "files/resume.b64.2.txt",
  "files/resume.b64.3.txt",
  "files/resume.b64.4.txt",
];

let cached: Promise<string> | null = null;

export function loadResumeUrl(): Promise<string> {
  if (!cached) {
    cached = (async () => {
      const chunks = await Promise.all(
        PARTS.map(async (p) => {
          const res = await fetch(p);
          if (!res.ok) throw new Error(`resume part ${p}: ${res.status}`);
          return (await res.text()).trim();
        })
      );
      const binary = atob(chunks.join(""));
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return URL.createObjectURL(
        new Blob([bytes], { type: "application/pdf" })
      );
    })();
  }
  return cached;
}

export function useResumeUrl(): string | null {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    loadResumeUrl().then((u) => live && setUrl(u)).catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return url;
}
