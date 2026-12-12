# PaulOS

PaulOS is a website portfolio designed to behave like a desktop computer with apps and windows for different sections. I followed the [HackClub webOS Jam tutorial](https://jams.hackclub.com/batch/webOS) for most of the desktop behaviour but changed app content and added my own features and styling.

Note to reviewers: The Coral Devlog time to count may be off, as I write the devlog in my README first before eventually adding it to Coral at a later point.

AI Declaration: I used it for debugging and for helping with styling like the carousel card and responsive mobile layout. I also used it for the `data-window-target` app handling and the window dragging fixes. The project content, design and development choices are mine.

Credits: [HackClub webOS Jam tutorial](https://jams.hackclub.com/batch/webOS) (base website and features)  
[unkernel.dev](https://www.unkernel.dev) (for styling and design inspiration)  
Geist font by [Vercel](https://vercel.com/font), served through [Google Fonts](https://fonts.google.com/specimen/Geist).

[Try PaulOS live](https://paulnarag.com/)

## How to run

PaulOS is a static website and for development, I used the Live Server VS Code extension.
```bash
git clone https://github.com/paulnarag/PaulOS.git
cd PaulOS
python3 -m http.server 8000
```
Open [localhost:8000](localhost:8000) after

## Devlog

## 11 December 2026

I fixed problems with window dragging so right clicking no longer starts a drag and windows cannot be dragged behind the menu bar. I also made sure that window positions stay the same even after resizing the browser. I also cleaned up the repo to get ready for shipping.

<img src="https://cdn.hackclub.com/01a267a0-e2f4-7085-a05f-ed635296b2e9/paste-1797034926184.png" alt="window below the menu bar" width="280px">

## 10 December 2026

I refined the mobile layout after testing the first version. I fixed window widths, spacing around project cards, carousel markers and the About window padding.

<img src="https://cdn.hackclub.com/01a2679f-caf3-7295-b1cf-c64691465a17/paste-1797034853719.png" alt="projects window on a phone-sized screen" width="280px">

## 9 December 2026

I added a dark fallback colour behind the wallpaper so the page no longer flashes a different colour while the image loads. I also removed hard coded duration counts from the Experience app because they became inaccurate over time.

<img src="https://cdn.hackclub.com/01a2679f-2eec-71f8-a227-90bca0b61b75/paste-1797034813791.png" alt="experience window with corrected dates" width="700px">

I then started adapting PaulOS for phones. Windows fit inside the screen, project cards stack their image above the text and long windows can scroll vertically.

## 1 December 2026

I expanded the Projects app by adding almost all if not all of my projects. Each project includes an image and a short description of what I built and learnt. I also added icons for the GitHub repos and live website links. I also renamed some icon files for standardising.

<img src="https://cdn.hackclub.com/01a23756-5847-7eed-8366-9628836b81b4/paste-1796224732603.png" alt="added projects to projects app (bus stopping bell)" width="350px">

## 30 November 2026

I changed the windows from the solid white panels to dark and transparent. The windows now uses a translucent background with a backdrop blur. I also updated the carousel markers and selected icon styling to match the dark design of the desktop. I also added animations so windows open and close slowly.

<img src="https://cdn.hackclub.com/01a23051-7ac9-78fd-8849-65e033af633d/paste-1796106973759.png" alt="desktop window redesign" width="350px">

## 26 November 2026

I redesigned the desktop by adding a dark wallpaper and changing the website's font to Geist (inspired by unkernel.dev), updated the menubar clock format and changed the desktop icon text and colour to match the new background.

<img src="https://cdn.hackclub.com/01a23049-30dc-7c31-ade7-f29e126c7510/paste-1796106430339.png" alt="desktop redesign" width="350px">

## 18 November 2026

I added an about app with a short introduction, photo and its own desktop icon. I also replaced the temporary projects icon, added a favicon and adjusted the window layout so that the content for the about app fits properly. I also improved desktop app icon selection so you can only select one app at a time and clicking anywhere outside the icons deselect the currently selected icons.

<img src="https://cdn.hackclub.com/01a23041-0397-7b1d-b6ca-48c6b9611fa6/paste-1796105896508.png" alt="about app" width="350px">

## 17 November 2026

I finished adding all the content for most of my projects with more projects to be added in the future. I also added clickable icons with links to the GitHub repo and Mozilla Add On (for the Chrome extensions)

<img src="https://cdn.hackclub.com/01a1ecf0-c378-791e-ade0-a2011cca7d41/2026-11-17-yapgen-project.png" alt="yapgen project" width="350px">

## 1 November 2026

I started the projects app as a carousell with a card for each project. The card includes a title, image and description. The carousell uses scroll snapping and markers so users can move between projects without needing to use extra JS. (AI assisted with the carousell)

<img src="https://cdn.hackclub.com/01a1ecf0-c2a7-746e-8264-1a632f8596d5/2026-11-01-project-carousel.jpg" alt="project carousel" width="350px">

## 16 October 2026

I filled up the experience app with all my activities and roles in school and outside. I also refined the window layout to fit the full list of experiences.

<img src="https://cdn.hackclub.com/01a1ecf0-c18f-788c-9a2c-0d7494ade7ef/2026-10-16-experience-app.jpg" alt="experience app" width="350px">

## 13 October 2026

I began creating the experience app and designed an experience card. Each card has a logo, role, organisation, date and a short description. I copied the code for the experience card from my previous website. The card had hover feedback as well.

## 18 September 2026

Made desktop icons responsive so the icons arrange themselves in columns based on the available height. I also added window focus handling so that when a window is clicked, its `z-index` increases and the window selected goes to the top.

<img src="https://cdn.hackclub.com/01a1ecf0-c0d3-74ad-8d54-fcb6ef62853e/2026-09-18-window-stacking.jpg" alt="window stacking" width="350px">

## 16 September 2026

Made the window code dynamic so windows could be created easily. Desktop icons now open their matching windows using `data-window-target` (AI assisted) instead of each app needing a separate handling function. I also added icon selection and deselection.

<img src="https://cdn.hackclub.com/01a1ecf0-bff0-7847-85a3-0f7e60d23d42/2026-09-16-app-icons.jpg" alt="app icons" width="350px">

## 15 September 2026

I added a menu bar with a clock and made the windows draggable and closeable. The window header became the drag handle while mouse events tracked the cursor and updated the window position.

<img src="https://cdn.hackclub.com/01a1ecf0-bf05-7f83-83d0-d62ddb3ec7c6/2026-09-15-draggable-window.jpg" alt="draggable window" width="350px">

## 14 September 2026

I built the first version of the welcome screen and setup the basic HTML, CSS and JS files using [HoTML](https://github.com/paulnarag/HoTML)! The window created would be the same kind of window used throughout the project.

<img src="https://cdn.hackclub.com/01a1ecf0-be02-7de3-9354-3c8e0fc240bf/2026-09-14-welcome-screen.jpg" alt="welcome screen" width="350px">
