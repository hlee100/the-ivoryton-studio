# The Ivoryton Studio

A responsive documentary and wedding photography portfolio for **Tony Donovan** of **The Ivoryton Studio** (Ivoryton, Connecticut), modernized from its original 2006 Dreamweaver codebase into a clean, mobile-capable static web experience.

**Repository:** [github.com/hlee100/the-ivoryton-studio](https://github.com/hlee100/the-ivoryton-studio)

---

## Overview

The Ivoryton Studio showcases Tony Donovan's photojournalistic wedding coverage, silver-gelatin documentary series (including *Sharpening the Saw*, held in the permanent collection of the Yale University Art Gallery), environmental and studio children's portraits, and the published hardcover monograph *Amos Congdon*.

### Key Features

- **Editorial Darkroom Design System (`ivoryton-style.css`)**: Cohesive warm obsidian, ivory, and burnished brass palette paired with `Cormorant Garamond` serif display typography and `Inter` UI typography.
- **Desktop & Mobile Navigation (`scripts/main.js`)**:
  - **Desktop (`> 1024px`)**: Clean single-row header with arrow-free hover and keyboard-accessible dropdown menus for `Portfolio` and `Weddings`.
  - **Mobile (`<= 1024px`)**: Full-height slide-out navigation drawer with split controls so visitors can tap a section title directly or expand its submenu using the toggle arrow beside it.
- **Resolution-Aware Editorial Lightbox**: Keyboard (`Esc`, `ArrowLeft`, `ArrowRight`), click, and touch-swipe image viewer across galleries. Legacy 2006 web-resolution prints (`< 480px` wide) are presented inside an archival ivory gallery mat to prevent pixelation, while high-resolution plates expand cleanly to fill the viewport.
- **Orientation-Preserving Gallery Grids**: Square museum-mat cards keep both vertical (`2:3`) and horizontal (`3:2`) frames uncropped and cleanly aligned across mobile, tablet, and desktop breakpoints.
- ***Amos Congdon* Monograph & Film Showcase (`amos-congdon.html`)**: Interactive 10-plate book spread carousel with thumbnail selector strip, literary excerpts, ISBN metadata (`978-0-618-26030-0`), and HTML5 video playback (`assets/video.mp4`).

---

## Pages & Site Structure

| Page | Title / Section | Contents |
| :--- | :--- | :--- |
| `index.html` | Home | Full-bleed hero (*Sharpening the Saw*), Stonington Vineyard wedding triptych, monograph spotlight, collections grid, and studio contact |
| `mystyle.html` | My Style & Approach | Tony Donovan's photographic philosophy, rehearsal workflow, and press/museum credentials |
| `children.html` | Children's Portraits | High-resolution environmental portrait spotlight plus 32-portrait archival collection |
| `portfolio.html` | Middletown Summer Hoopfest | 2009–2011 tournament documentary series (supported by a 2010 Middletown Commission on the Arts grant) |
| `sawmill.html` | Amos Congdon Sawmill | 20 black-and-white documentary plates from Lyme, Connecticut |
| `army.html` | Army Truck | 9-plate documentary study of a retired New England flatbed truck |
| `belfast.html` | Belfast, Ireland | 23 black-and-white street and portrait photographs from Belfast neighborhoods |
| `weddings.html` | Wedding Stories | Hub linking all couple collections plus 5 featured archive weddings (1995–2005) |
| `staab.html` | Erin & Chris Staab (2007) | 24 photographs from the Griswold Museum, Old Lyme, CT |
| `hilton.html` | Jen & Nathan Hilton (2006) | 15 photographs from Wadsworth Mansion, Middletown, CT |
| `high.html` | Liz & Ryan High (2003) | 12 photographs from Harkness Mansion, Waterford, CT |
| `willy.html` | Jamie & Steven Willy (2002) | 3 high-resolution vineyard portraits and 12 reception/detail photographs from Stonington Vineyard |
| `amos-congdon.html` | The Amos Congdon Book | Interactive book spread carousel, synopsis, quotes, and documentary video |
| `links.html` | Venues, Colleagues & Links | Categorized directory of venues, arts organizations, photography resources, and wedding directories |

---

## Project Layout

```text
the-ivoryton-studio/
├── index.html
├── mystyle.html
├── children.html
├── portfolio.html
├── sawmill.html
├── army.html
├── belfast.html
├── weddings.html
├── staab.html
├── hilton.html
├── high.html
├── willy.html
├── amos-congdon.html
├── links.html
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
