import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";

import useWindowStore from "#store/window";
import useLocationStore from "#store/location";
import { locations, type FolderNode } from "#constants";

const projects = locations.work?.children ?? [];
const STORAGE_KEY = "macfolio-desktop-folders-v2";
// Clean default grid: one column, even spacing, no overlap.
const gridPosition = (index: number) => ({ left: 24, top: 24 + index * 118 });

type Saved = Record<string, { x: number; y: number }>;
const loadSaved = (): Saved => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as Saved;
  } catch {
    return {};
  }
};

const Home = () => {
  const { openWindow } = useWindowStore();
  const { setActiveLocation } = useLocationStore();

  const handleOpenProjectFinder = (project: FolderNode) => {
    setActiveLocation(project);
    openWindow("finder");
  };

  useGSAP(() => {
    const saved = loadSaved();
    document.querySelectorAll<HTMLElement>(".folder").forEach((el) => {
      const pos = saved[el.dataset.folderId ?? ""];
      if (pos && Number.isFinite(pos.x) && Number.isFinite(pos.y)) {
        el.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      }
    });
    Draggable.create(".folder", {
      onDragEnd() {
        const next = loadSaved();
        next[this.target.dataset.folderId] = { x: this.x, y: this.y };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* storage unavailable */
        }
      },
    });
  }, []);

  return (
    <section id="home">
      <ul>
        {projects.map((project, index) => {
          if (project.kind !== "folder") return null;
          const { left, top } = gridPosition(index);
          return (
            <li
              key={project.id}
              data-folder-id={String(project.id)}
              className="group folder"
              style={{ left, top, width: 112 }}
              onClick={() => handleOpenProjectFinder(project)}
            >
              <img src="/images/folder.png" alt={project.name} />
              <p style={{ textShadow: "0 1px 4px rgba(0,0,0,.8)" }}>{project.name}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Home;
