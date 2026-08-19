# macfolio — Project Documentation

A macOS-desktop-styled portfolio site: a wallpaper desktop with draggable
"windows" (Finder, Safari, Terminal, Photos, Contact, Resume), a dock, and a
menu bar, plus a separate mobile layout that swaps the windowing metaphor for
a simple screen-stack. Built with **Vite + React 19 + TypeScript**, styled
with **Tailwind CSS 4**, animated with **GSAP**, and state is managed with
**Zustand** (+ `immer` for ergonomic nested updates).

There is no backend — all content (projects, tech stack, socials, gallery,
blog links) lives as static data in `src/constants/index.ts`.

## How to read this document

Files are grouped by directory, roughly in the order data flows: constants →
stores → HOCs → components → windows → app entry. Each entry says what the
file does, its key exports, and how it's used elsewhere.

---

## Root config

### `package.json`
Project metadata and scripts.
- `dev` — `vite` dev server.
- `build` — `tsc -b && vite build`. The `tsc -b` step type-checks the whole
  project (via `tsconfig.json`'s project references) and fails the build on
  any type error, *before* Vite bundles anything.
- `lint` — `eslint .` (flat config, see below).
- `preview` — serves the production build locally.

Notable dependencies: `zustand` (+ `immer` middleware) for state, `gsap` +
`@gsap/react` for animation and the window-dragging (`Draggable` plugin),
`@radix-ui/react-dropdown-menu` for the theme switcher, `react-pdf` for the
in-app resume viewer, `react-tooltip` for dock labels, `dayjs` for the
menu-bar clock, `lucide-react` for icons.

### `tsconfig.json`
Root TS config. Holds no compiler options itself — it's a *solution file*
that references the two real configs below via TypeScript's [project
references](https://www.typescriptlang.org/docs/handbook/project-references.html),
which is what lets `tsc -b` type-check both the app code and the Node-side
Vite config in one command.

### `tsconfig.app.json`
Compiler options for everything under `src/`. Key choices:
- `moduleResolution: "Bundler"` + `jsx: "react-jsx"` — matches how Vite
  actually resolves/transforms modules (esbuild), so type-checking agrees
  with what the bundler will do.
- `strict: true`, `noUnusedLocals`, `noUnusedParameters`,
  `noFallthroughCasesInSwitch` — the "no `any` as a shortcut" guardrails.
- `paths` — mirrors `vite.config.ts`'s `resolve.alias` exactly (`#components`,
  `#constants`, `#store`, `#hoc`, `#windows`, `#lib`, each with a `/*` variant
  for subpaths), so editor/type-checking import resolution matches the
  runtime bundler's resolution.

### `tsconfig.node.json`
Compiler options for `vite.config.ts` itself (which runs under Node, not the
browser — different `lib`, no DOM types needed).

### `vite.config.ts`
Vite's build/dev config. Registers the React plugin and the Tailwind Vite
plugin, and defines the `#alias` path aliases (as absolute filesystem paths)
that both the bundler and TypeScript use to resolve imports like
`#store/window` without relative `../../` chains.

### `eslint.config.js`
Flat ESLint config. Lints `.js/.jsx/.ts/.tsx`, combining the base JS
recommended rules, `typescript-eslint`'s recommended rules, the React Hooks
plugin (catches missing/incorrect hook dependencies), and React Refresh's
Vite rule (warns if a file mixes component and non-component exports in a
way that breaks HMR). `no-unused-vars` is delegated entirely to the
TypeScript-aware version so it understands types/interfaces correctly.

### `components.json`
shadcn/ui config — tells the shadcn CLI (if used to add more UI primitives
later) that this project is TSX-based (`"tsx": true"`), uses the "new-york"
style, and where its path aliases point (`#components`, `#lib`, etc.).

### `index.html`
The single HTML page Vite serves. Loads `/src/main.tsx` as an ES module —
everything else is rendered by React into `<div id="root">`.

### `.gitignore`, `README.md`
Standard housekeeping; README is the original Vite template boilerplate.

---

## `src/` — entry points

### `src/main.tsx`
The actual entry point. Grabs `#root` from the DOM, throws early if it's
missing (fail-fast instead of a confusing runtime null-pointer later),
imports the global stylesheet, and mounts `<App />` inside `<StrictMode>`.

### `src/App.tsx`
The component tree root. Registers GSAP's `Draggable` plugin once, then
renders every top-level piece of UI unconditionally: the menu bar
(`Navbar`/`MobileNavbar`), the welcome hero text, the dock, and **both** the
desktop and mobile version of every window (e.g. `<Terminal />` and
`<MobileTerminal />` side by side). Each pair is self-gating — the desktop
variant only paints above 640px, the mobile variant only below — so exactly
one of each pair is ever visible, controlled entirely by
`WindowWrapper`/`MobileWindowWrapper` (see HOCs below), not by `App.tsx`
itself.

### `src/index.css`
Global stylesheet. Imports the Georama/Roboto Mono webfonts, Tailwind 4, and
`tw-animate-css`. Defines the `dark` variant (class-based dark mode), forces
the `html`/`body` to fill the viewport with the desktop wallpaper as a fixed
background, declares a few reusable `@theme` design tokens (custom font
vars, a `3xl`/`xs` breakpoint, a small `dark-*` color scale used for glass/
translucent panels) and utility classes (`flex-center`, `col-center`,
`abs-center`) used throughout the window components. Also holds the
component-specific layout rules for the dock, windows, Finder sidebar,
Safari blog cards, terminal output, etc. — this is a plain CSS file, not
CSS-in-JS, so it's the one place styling logic lives outside the components.

### `src/vite-env.d.ts`
Single triple-slash reference (`/// <reference types="vite/client" />`).
This is what gives TypeScript ambient type declarations for things that
aren't real JS modules — importing a `.css` file, `import.meta.env`,
`import.meta.url` asset URLs, etc. Without this file, `tsc` would fail on
every `import "./index.css"` and every `react-pdf` CSS import.

---

## `src/constants/index.ts` — the single source of truth for content

This is the biggest and most important file for anyone personalizing the
site. It defines both the **types** for all static content and the **data**
itself.

### Types
- `WindowKey` — union of every window that can actually open in-app
  (`"finder" | "contact" | "resume" | "safari" | "photos" | "terminal" |
  "txtfile" | "imgfile"`). This is the backbone type: the Zustand window
  store is keyed by it, and every `openWindow(...)`/`closeWindow(...)` call
  is checked against it at compile time.
- `NavLink`, `NavIcon` — the top menu bar's text links (Projects/Contact/
  Resume) and icon-only items (wifi/search/user/theme).
- `DockApp` — one dock icon. `id`/`name`/`icon`/`canOpen`/`showOnMobile` as
  before, plus an optional `href`. **If `href` is set, clicking the icon
  does `window.open(href)` instead of toggling an in-app window** — this is
  how the external-link "Deep Dive" icon works without needing its own
  window or `WindowKey` entry. When `href` is absent, `id` is guaranteed
  (by construction, not by the type checker) to be a real `WindowKey`.
- `BlogPost`, `TechStackCategory`, `Social`, `PhotosLink`, `GalleryImage` —
  simple record shapes for the Safari/Terminal/Contact/Photos content.
- **Finder tree types** — this is the more interesting part:
  - `FileType = "txt" | "url" | "img" | "fig" | "pdf"`
  - `FolderNode` — has `children: LocationNode[]` and an optional
    `windowPosition` (where its Finder window should render on open).
  - `TextFileNode` / `LinkFileNode` / `ImageFileNode` / `PdfFileNode` — one
    interface per `fileType`, each carrying only the fields that file type
    actually needs (`description`/`subtitle`/`image` for text,
    `href` for links, `imageUrl` for images). This is a **discriminated
    union on `kind` then `fileType`** — e.g. `if (item.fileType === "img")`
    narrows `item` to `ImageFileNode` and `item.imageUrl` is available
    without a cast.
  - `FileNode = TextFileNode | LinkFileNode | ImageFileNode | PdfFileNode`,
    `LocationNode = FolderNode | FileNode` — used everywhere Finder items
    are passed around (the window store's `data` field, the `Finder`
    component's props, etc.).
  - `RootLocationType = "work" | "about" | "resume" | "trash"`,
    `RootLocation` — the four top-level Finder "favorites".

### Data
- `navLinks`, `navIcons`, `dockApps` (includes the "Deep Dive" external-link
  entry), `blogPosts`, `techStack`, `socials`, `photosLinks`, `gallery` —
  straightforward arrays of the types above.
- `WORK_LOCATION` — the three real project folders (Fomena, Sam Tires Web
  App, Sichauns Palace App), each a `FolderNode` containing a description
  `.txt` file and a screenshot `.png` file.
- `ABOUT_LOCATION` — two real photos plus an `about-me.txt` bio file.
- `RESUME_LOCATION` — a single `Resume.pdf` entry (opens the `Resume`
  window rather than being previewed inline).
- `TRASH_LOCATION` — decorative filler images, unrelated to identity.
- `locations` — `Record<RootLocationType, RootLocation>`, keyed lookup used
  by the location store's default and by `Finder`'s sidebar.
- `INITIAL_Z_INDEX`, `WINDOW_CONFIG` — the initial `{isOpen, zIndex, data}`
  state for every `WindowKey`, consumed directly by the window store.

**To personalize further:** this file is the only one you need to touch —
change `dockApps`, `techStack`, `socials`, or the `*_LOCATION` trees and
every component downstream picks it up automatically (nothing else hardcodes
content).

---

## `src/store/` — global state (Zustand)

### `src/store/window.ts`
`useWindowStore` — tracks, for every `WindowKey`: whether it's open, its
current stacking `zIndex`, and any `data` payload passed to it (e.g. which
gallery image or which text file is being shown). Actions:
- `openWindow(key, data?)` — marks it open, brings it to front (assigns
  `nextZIndex` and increments the counter), and stores `data` if given
  (otherwise keeps whatever `data` was there before).
- `closeWindow(key)` — marks it closed, resets its z-index, clears `data`.
- `focusWindow(key)` — just brings it to front, used when a window is
  clicked/dragged without opening/closing it.

Built with `immer`'s middleware so each action can mutate `state.x = y`
directly inside `set(...)` instead of manually spreading/cloning nested
objects — important here because `windows` is a nested
`Record<WindowKey, WindowState>`.

### `src/store/location.ts`
`useLocationStore` — tracks which Finder location/folder is currently
"active" (i.e. whose children are shown in the Finder content pane).
Defaults to `locations.work`. `setActiveLocation(node)` navigates into a
folder or file's context; `resetActiveLocation()` returns to the default.
Kept separate from the window store because Finder navigation state is
conceptually unrelated to which windows are open — you can navigate Finder
without any window being open, and closing/reopening Finder shouldn't reset
where you were.

---

## `src/hoc/` — window-chrome higher-order components

Both HOCs take `(Component, windowKey)` and return a new component that
wraps `Component` with the plumbing needed to behave like an OS window, so
individual window components (`Finder`, `Safari`, etc.) only need to render
their *content* — open/close/focus/drag/visibility is handled once, here.

### `src/hoc/WindowWrapper.tsx` (desktop)
Generic over the wrapped component's props: `WindowWrapper = <P extends
object>(Component: ComponentType<P>, windowKey: WindowKey): FC<P> => ...`.
For the given `windowKey` it:
1. Reads `isOpen`/`zIndex` from the window store.
2. Tracks a `isDesktop` flag (`window.innerWidth >= 640`, updated on
   resize) — renders `null` entirely below that breakpoint, handing off to
   the mobile wrapper.
3. On open, animates in with GSAP (`scale`/`opacity`/`y` tween).
4. Makes the window draggable via GSAP's `Draggable`, calling
   `focusWindow(windowKey)` on press so dragging also brings it to front.
5. Toggles the underlying DOM node's `display` directly (rather than
   conditionally rendering) so GSAP's open animation has a real element to
   animate from turn one, and so drag state isn't destroyed by
   mount/unmount cycles.

### `src/hoc/MobileWindowWrapper.tsx` (mobile)
Same generic signature, much simpler: no dragging, no GSAP-animated open —
just tracks `isMobile` (`< 640px`) and conditionally renders the wrapped
component inside a `<section id="mobile-{windowKey}">`, or `null` if closed
or on desktop.

---

## `src/components/` — chrome & shared UI (not window content)

### `src/components/index.ts`
Barrel file re-exporting `Dock`, `Home`, `Navbar`, `Welcome`,
`WindowControls`, `MobileNavbar` so `App.tsx` can import them all from
`#components` in one line.

### `src/components/Dock.tsx`
The bottom dock. Renders one button per `DockApp`. Two behaviors on click,
decided by `toggleApp`:
- If the app has an `href` (currently only "Deep Dive"), opens it in a new
  tab via `window.open(href, "_blank", "noopener,noreferrer")` — never
  touches the window store.
- Otherwise (a real window app), looks up its `WindowKey` in the store and
  toggles it open/closed.

Also owns the GSAP "magnification" effect: on `mousemove` over the dock, it
computes each icon's distance from the cursor and scales/lifts nearby icons
with a Gaussian falloff (`Math.exp(-distance²/…)`), resetting on
`mouseleave`. Icons that can't be interacted with (`canOpen: false` and no
`href` — currently just "Archive"/Trash) render at reduced opacity and are
`disabled`.

### `src/components/Home.tsx`
Renders the draggable project folders scattered on the desktop background
(one per entry in `locations.work.children`, positioned via each folder's
`windowPosition` Tailwind classes). Clicking a folder sets it as the active
Finder location and opens the Finder window — this is the "double-click a
project folder icon on your desktop" interaction. Also registers those
folder elements as GSAP `Draggable`s so they can be nudged around
independent of the Finder window itself.

### `src/components/Navbar.tsx`
The desktop menu bar: logo + site name, the `navLinks` (Projects/Contact/
Resume — clicking opens the corresponding window directly), and on the
right the `navIcons` row (wifi/search/user icons, plus the `Theme` switcher
in the 4th slot) and the live clock (`dayjs`).

### `src/components/Theme.tsx`
Light/Dark/System theme switcher, rendered as a Radix dropdown menu
triggered by the menu-bar icon. Persists the choice to `localStorage`
("light"/"dark", or removes the key entirely for "system"), and applies it
by toggling the `dark` class on `<html>` — which is what `index.css`'s
`@custom-variant dark` selector keys off of. "System" additionally listens
to `prefers-color-scheme` via `matchMedia` at apply-time (not reactively —
it's read once when you pick "System", not re-evaluated live if the OS
theme changes after that).

### `src/components/Welcome.tsx`
The big "Hey, I'm Kobe! welcome to my *portfolio.*" hero text. Splits the
string into one `<span>` per character and, on mouse move over the text,
animates each letter's variable-font `wght` axis based on proximity to the
cursor (same Gaussian-falloff idea as the dock), producing a "bulge near the
cursor" effect that eases back to a resting weight on mouse-leave.

### `src/components/WindowControls.tsx`
The traffic-light (close/minimize/maximize) buttons shown in every window's
header. Only "close" is wired up (`closeWindow(target)`); minimize/maximize
are decorative for now.

### `src/components/mobile/Home.tsx`
Mobile home screen — just two tappable icons (Resume, Skills/Terminal),
much sparser than the desktop's full project-folder desktop.

### `src/components/mobile/Navbar.tsx`
Mobile status bar mimicking iOS: clock, a dark "notch" placeholder, and
Wifi/Battery icons. Purely decorative.

### `src/components/mobile/WindowHeader.tsx`
The shared header used by every mobile window (`MobileWindowHeader`): a
"Go Back" control (calls a custom `onBack` if given — used by Finder to pop
one breadcrumb level instead of closing — otherwise falls back to
`closeWindow(windowKey)`) plus a centered title.

### `src/components/ui/dropdown-menu.tsx`
The shadcn/Radix dropdown-menu primitive wrappers (`DropdownMenu`,
`DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, etc.).
Generated/vendored boilerplate — thin wrappers around
`@radix-ui/react-dropdown-menu` that just apply Tailwind classes via the
`cn()` helper and add `data-slot` attributes for styling hooks. Only a
handful of these (`DropdownMenu`, `DropdownMenuContent`, `DropdownMenuItem`,
`DropdownMenuTrigger`) are actually used, by `Theme.tsx`; the rest
(`Checkbox`/`Radio`/`Sub` variants, `Shortcut`, `Label`, `Separator`) exist
for future use if the menu grows.

---

## `src/lib/utils.ts`
`cn(...)` — merges Tailwind class strings, combining `clsx` (conditional
class composition) with `tailwind-merge` (resolves conflicting Tailwind
utilities so the *last* one wins, e.g. `cn("p-2", isBig && "p-4")` correctly
yields just `"p-4"` instead of both). Used by the dropdown-menu primitives.

---

## `src/windows/` — desktop window content

Each file here is *just the content* of one window — chrome (drag, open/
close animation, visibility) is added by wrapping the component with
`WindowWrapper(Component, windowKey)` at the bottom of the file, and that
wrapped version is what's actually exported/rendered.

### `src/windows/index.ts`
Barrel file re-exporting every desktop window plus `MobileSafari` (the only
mobile window re-exported from here — the rest are imported directly by
path in `App.tsx`, which is a slight inconsistency inherited from the
original codebase rather than something introduced during the TS
conversion).

### `src/windows/Finder.tsx`
The most complex window. Two-pane layout: a sidebar (the four `locations`
root folders, plus the Work folder's own children shortcut list) and a
content pane showing whatever `activeLocation`'s children are. Clicking a
sidebar or content item calls `setActiveLocation`; clicking a *file* in the
content pane (`openItem`) branches on `fileType`:
- `pdf` → opens the `Resume` window.
- `fig`/`url` (with an `href`) → opens that URL in a new tab.
- `txt` → opens the `txtfile` window with that node as `data`.
- `img` → opens the `imgfile` window with that node as `data`.

This branching is exactly what the `FileNode` discriminated union in
`constants/index.ts` is for — each `if (item.fileType === "...")` branch
narrows `item` to the specific interface with exactly the fields that
branch needs.

### `src/windows/Photos.tsx`
The "Gallery" window: a sidebar of `photosLinks` (Library/Memories/Places/
People/Favorites — currently just labels, not filtered views) and a grid of
`gallery` images. Clicking an image opens the `imgfile` window with an
ad-hoc `ImageFileNode`-shaped object built inline (not sourced from
`constants`, since gallery photos aren't part of the Finder tree).

### `src/windows/Safari.tsx`
The "Articles" window — a fake browser chrome (back/forward, address bar,
share icons — all decorative) around a list of `blogPosts`, each linking out
to a real external article.

### `src/windows/Terminal.tsx`
The "Skills" window — styled like a terminal print-out (`@kobe % show tech
stack`), listing every `techStack` category and its `items`, with a footer
line stating `{techStack.length} of {techStack.length} stacks loaded
successfully (100%)` — computed from the actual array length rather than a
hardcoded number, so it can't silently go stale if a category is added or
removed.

### `src/windows/Contact.tsx`
Photo, short pitch, email/location line, and the `socials` list as colored
link buttons.

### `src/windows/Resume.tsx`
Renders `public/files/resume.pdf`'s first page via `react-pdf`
(`Document`/`Page`), plus a direct `<a download>` link to fetch the raw PDF.
Sets `pdfjs`'s worker script URL once at module load (required for
`react-pdf` to do PDF parsing off the main thread).

### `src/windows/file/Text.tsx`
The `txtfile` window — renders whatever `TextFileNode` is currently in the
store's `windows.txtfile.data` (optional avatar image, optional subtitle,
then each `description` paragraph). Used for both the About-me bio and each
project's description file. Returns `null` if there's no data, or if the
data present isn't actually a `"txt"` node (defensive narrowing — see the
`Image.tsx` note below for why this check exists).

### `src/windows/file/Image.tsx`
The `imgfile` window — a simple image preview with decorative edit/add/
share icons, driven by `windows.imgfile.data`. Reads `data.name` (not
`data.title` — this was a pre-existing bug fixed during the TypeScript
conversion: the component used to destructure a `title` field that nothing
ever set, so the preview's alt text was silently `undefined`).

### `src/windows/mobile/*`
Mobile counterparts of the six windows above, each wrapped with
`MobileWindowWrapper` instead of `WindowWrapper` and using
`MobileWindowHeader` for its header instead of `WindowControls`. Content is
largely the same data, restyled for a single-column mobile screen. The
mobile `Finder` is meaningfully different from its desktop counterpart: it
has no persistent sidebar, and instead implements breadcrumb-based
navigation (`currentFolder`/`breadcrumb` state) so drilling into folders on
mobile feels like navigating screens rather than clicking a sidebar.

### `src/windows/mobile/file/Image.tsx`, `Text.tsx`
Same idea as their desktop equivalents, rendered inside a
`MobileWindowHeader` instead of `WindowControls`.

---

## `public/` — static assets

- `images/` — all window-chrome art (dock icons, folder/file-type icons,
  the desktop wallpaper) plus content images: `kobe-1.jpg`/`kobe-2.jpg`
  (real photos, used in About/Contact), `project-1/2/3.png` (generic
  screenshot placeholders reused for the three real work projects, since no
  actual product screenshots exist yet), `gal1-4.png` (decorative gallery
  filler), `trash-1/2.png` (decorative trash filler), `deepdive.svg` (the
  globe icon added for the new external-link dock app), plus a handful of
  leftover template images (`adrian*.jpg`, `figma.png`, `notes.png`, etc.)
  that are no longer referenced by any component now that content is
  personalized — safe to delete if you want to trim the repo.
- `icons/` — small SVG icons for the menu bar, socials, Finder sidebar,
  and gallery sidebar.
- `files/resume.pdf` — the actual resume served by the Resume window.
- `readme/` — screenshots used only in `README.md`, unrelated to the app.
- `macbook.png`, `vite.svg` — favicon and Vite's default asset (favicon
  currently points at `macbook.png`, not `vite.svg`).

---

## Data flow, in one picture

```
constants/index.ts  (all static content + types)
        │
        ├──> store/window.ts    (which windows are open, with what data)
        ├──> store/location.ts  (which Finder folder is active)
        │
        ▼
components/*  +  windows/*        (read the stores, render UI, call actions)
        │
        ▼
hoc/WindowWrapper.tsx / MobileWindowWrapper.tsx
   (adds drag/animate/show-hide chrome around each window's content)
        │
        ▼
App.tsx  →  main.tsx  →  index.html
```

Everything is client-only and static: there is no server, no data fetching,
and no routing library — the entire "site" is one page whose visible state
is just two Zustand stores.
