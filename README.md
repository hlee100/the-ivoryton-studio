# The Ivoryton Studio

A responsive documentary and portrait photography portfolio for **Tony Donovan** of **The Ivoryton Studio** (Ivoryton, Connecticut), modernized from its original 2006 Dreamweaver codebase into a clean, mobile-capable static web experience.

**Repository:** [github.com/hlee100/the-ivoryton-studio](https://github.com/hlee100/the-ivoryton-studio)

---

## Overview

The Ivoryton Studio showcases Tony Donovan's silver-gelatin documentary series (including *Sharpening the Saw*, held in the permanent collection of the Yale University Art Gallery), *Middletown Summer Hoopfest*, environmental and studio children's portraits, and the published hardcover monograph *Amos Congdon*.

### Key Features

- **Editorial Darkroom Design System (`ivoryton-style.css`)**: Cohesive warm obsidian, ivory, and burnished brass palette paired with `Cormorant Garamond` serif display typography and `Inter` UI typography.
- **Desktop & Mobile Navigation (`scripts/main.js`)**:
  - **Desktop (`> 1024px`)**: Clean single-row header with arrow-free hover and keyboard-accessible dropdown menu for `Portfolio`.
  - **Mobile (`<= 1024px`)**: Full-height slide-out navigation drawer with split controls so visitors can tap `Portfolio` directly or expand its submenu using the toggle arrow beside it.
- **Resolution-Aware Editorial Lightbox**: Keyboard (`Esc`, `ArrowLeft`, `ArrowRight`), click, and touch-swipe image viewer across galleries. Legacy 2006 web-resolution prints (`< 480px` wide) are presented inside an archival ivory gallery mat to prevent pixelation, while high-resolution plates expand cleanly to fill the viewport.
- **Orientation-Preserving Gallery Grids**: Square museum-mat cards keep both vertical (`2:3`) and horizontal (`3:2`) frames uncropped and cleanly aligned across mobile, tablet, and desktop breakpoints.
- ***Amos Congdon* Monograph & Film Showcase (`amos-congdon.html`)**: Interactive 10-plate book spread carousel with thumbnail selector strip, literary excerpts, ISBN metadata (`978-0-618-26030-0`), and HTML5 video playback (`assets/video.mp4`).

---

## Pages & Site Structure

| Page | Title / Section | Contents |
| :--- | :--- | :--- |
| `index.html` | Home | Full-bleed hero (*Sharpening the Saw*), selected portfolio collections grid, Middletown Hoopfest triptych, monograph spotlight, and studio contact |
| `portfolio.html` | Documentary Portfolio | Portfolio collections hub plus the Middletown Summer Hoopfest (2009–2011) tournament documentary series (supported by a 2010 Middletown Commission on the Arts grant) |
| `sawmill.html` | Amos Congdon Sawmill | 20 black-and-white documentary plates from Lyme, Connecticut |
| `army.html` | Army Truck | 9-plate documentary study of a retired New England flatbed truck |
| `belfast.html` | Belfast, Ireland | 23 black-and-white street and portrait photographs from Belfast neighborhoods |
| `children.html` | Children's Portraits | High-resolution environmental portrait spotlight plus 32-portrait archival collection |
| `amos-congdon.html` | The Amos Congdon Book | Interactive book spread carousel, synopsis, quotes, and documentary video |
| `mystyle.html` | My Style & Approach | Tony Donovan's photographic philosophy and press/museum credentials |
| `links.html` | Arts, Colleagues & Links | Categorized directory of arts organizations, photography resources, and community partners |

> Note: Legacy wedding gallery files (`weddings.html`, `staab.html`, `hilton.html`, `high.html`, `willy.html`) and their assets remain preserved in the repository, unlinked from active site navigation.

---

## Project Layout

```text
the-ivoryton-studio/
├── index.html
├── portfolio.html
├── sawmill.html
├── army.html
├── belfast.html
├── children.html
├── amos-congdon.html
├── mystyle.html
├── links.html
├── weddings.html            # Preserved archival page (unlinked)
├── staab.html               # Preserved archival page (unlinked)
├── hilton.html              # Preserved archival page (unlinked)
├── high.html                # Preserved archival page (unlinked)
├── willy.html               # Preserved archival page (unlinked)
├── ivoryton-style.css       # Shared responsive design system & layout styles
├── scripts/
│   └── main.js              # Mobile drawer, lightbox viewer & book carousel
├── assets/                  # Photography archives, book spreads & documentary video
├── .vscode/
│   └── settings.json        # Live Server port configuration (5502)
├── LICENSE                  # MIT License
└── README.md
```

---

## Running Locally

This site uses pure static **HTML5**, **CSS3**, and **vanilla JavaScript** with no build step or package dependencies.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/hlee100/the-ivoryton-studio.git
   cd the-ivoryton-studio
   ```
2. **Serve locally** using any static web server:
   - **VS Code Live Server**: Open the folder in VS Code and click **Go Live** (configured for port `5502` in `.vscode/settings.json`).
   - **Python**:
     ```bash
     python -m http.server 5502
     ```
   - **Node.js**:
     ```bash
     npx serve . -p 5502
     ```
3. Open `http://localhost:5502` in your browser.

---

## Credits & License

- **Photography & Monograph**: Tony Donovan &mdash; The Ivoryton Studio, 108 Main Street - Box 431, Ivoryton, CT 06442
- **Web Modernization & Development**: Henry Lee ([`@hlee100`](https://github.com/hlee100))
- **License**: Distributed under the [MIT License](LICENSE).
