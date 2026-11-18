# PaulOS Devlog

PaulOS is a website portfolio designed to behave like a desktop computer with apps and windows for different sections. I followed the [HackClub webOS Jam tutorial](https://jams.hackclub.com/batch/webOS) for most of the desktop behaviour but changed app content and added my own features and styling.

AI declaration: minor styling and carousel card

## 14 September 2026

I built the first version of the welcome screen and setup the basic HTML, CSS and JS files using [HoTML](https://github.com/paulnarag/HoTML)! The window created would be the same kind of window used throughout the project.

<img src="assets/devlog/2026-09-14-welcome-screen.jpg" alt="welcome screen" width="350px">

## 15 September 2026

I added a menu bar with a clock and made the windows draggable and closeable. The window header became the drag handle while mouse events tracked the cursor and updated the window position.

<img src="assets/devlog/2026-09-15-draggable-window.jpg" alt="draggable window" width="350px">

## 16 September 2026

Made the window code dynamic so windows could be created easily. Desktop icons now open their matching windows using `data-window-target` (AI assisted) instead of each app needing a separate handling function. I also added icon selection and deselection.

<img src="assets/devlog/2026-09-16-app-icons.jpg" alt="app icons" width="350px">

## 18 September 2026

Made desktop icons responsive so the icons arrange themselves in columns based on the available height. I also added window focus handling so that when a window is clicked, its `z-index` increases and the window selected goes to the top.

<img src="assets/devlog/2026-09-18-window-stacking.jpg" alt="window stacking" width="350px">

## 13 October 2026

I began creating the experience app and designed an experience card. Each card has a logo, role, organisation, date and a short description. I copied the code for the experience card from my previous website. The card had hover feedback as well.

## 16 October 2026

I filled up the experience app with all my activities and roles in school and outside. I also refined the window layout to fit the full list of experiences.

<img src="assets/devlog/2026-10-16-experience-app.jpg" alt="experience app" width="350px">

## 1 November 2026

I started the projects app as a carousell with a card for each project. The card includes a title, image and description. The carousell uses scroll snapping and markers so users can move between projects without needing to use extra JS. (AI assisted with the carousell)

<img src="assets/devlog/2026-11-01-project-carousel.jpg" alt="project carousel" width="350px">

## 17 November 2026

I finished adding all the content for most of my projects with more projects to be added in the future. I also added clickable icons with links to the GitHub repo and Mozilla Add On (for the Chrome extensions)

<img src="assets/devlog/2026-11-17-yapgen-project.png" alt="yapgen project" width="350px">
