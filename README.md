# Yisrael Castañares | Developer Portfolio

A personal developer portfolio built with React, Vite and Tailwind CSS. It introduces me as a BSIT student at Asia Pacific College with a cybersecurity focus, and it showcases my web projects, skills and photos in a retro arcade-inspired design.

**Live site:** https://WyattAhrke23.github.io/WEBPROG-MTprog/

## Features

- **Responsive layout:** mobile-first design with a collapsible mobile menu.
- **Persistent dark/light mode:** the theme is saved in `localStorage` and restored on refresh.
- **Projects showcase:** filter by category, search by keyword, and open a details modal for each project.
- **Live GitHub data:** a "Latest on GitHub" section fetches my public repositories from the GitHub API, with loading and error states.
- **Photo gallery:** a keyboard-accessible lightbox (arrow keys to browse, Esc to close).
- **Contact form:** controlled inputs with validation, plus GitHub, LinkedIn and email links.
- **Multi-page navigation:** Home, About, Projects, Gallery and Contact using React Router.

## Projects featured

| Project | Course | Stack | Links |
|---|---|---|---|
| VYATT | USERDES + WebProg | React, Vite, CSS | [Live](https://wyattahrke23.github.io/vyatt/) · [Source](https://github.com/WyattAhrke23/vyatt) |
| The Teyvat Journal | WebProg | HTML, CSS, JavaScript | [Live](https://wyattahrke23.github.io/teyvat-journal/) · [Source](https://github.com/WyattAhrke23/teyvat-journal) |
| Mini Expense Tracker | WebProg | HTML, CSS, JavaScript | [Live](https://wyattahrke23.github.io/expense-tracker/) · [Source](https://github.com/WyattAhrke23/expense-tracker) |

## Tech stack

- [React](https://react.dev) with hooks (`useState`, `useEffect`, `useMemo`, `useRef`)
- [Vite](https://vite.dev) for development and builds
- [Tailwind CSS](https://tailwindcss.com) for styling
- [React Router](https://reactrouter.com) (`HashRouter`, for GitHub Pages)
- [gh-pages](https://www.npmjs.com/package/gh-pages) for deployment

## Project structure

```
src/
  components/   Navbar, Hero, About, Projects, ProjectCard, ProjectModal,
                GithubRepos, Gallery, ContactForm, Footer, ...
  data/         projects.js, skills.js, profile.js, photos.js
  hooks/        useTheme.js, useGithubRepos.js
  pages/        Home, About, ProjectsPage, GalleryPage, ContactPage
```

Repeating content (projects, skills, photos, links) lives in arrays in `src/data/` and is rendered with `.map()`.

## Run it locally

```bash
git clone https://github.com/WyattAhrke23/WEBPROG-MTprog.git
cd WEBPROG-MTprog
npm install
npm run dev
```

Then open the local URL printed in the terminal (usually `http://localhost:5173/WEBPROG-MTprog/`).

## Deploy

```bash
npm run build      # check that the production build works
npm run deploy     # publishes the dist/ folder to the gh-pages branch
```

In the repository settings, GitHub Pages is set to deploy from the `gh-pages` branch.

## Credits

- Fonts: Archivo, Archivo Black and Space Mono via [Google Fonts](https://fonts.google.com)
- Color palette: [Color Hunt](https://colorhunt.co)
- Code assistance and guidance: Claude (Anthropic)

## Author

**Yisrael Wyatt Castañares**, BSIT student at Asia Pacific College, Makati City, Philippines.

[GitHub](https://github.com/WyattAhrke23) · [LinkedIn](https://www.linkedin.com/in/yisrael-wyatt-casta%C3%B1ares-a8953739b/) · castanareswyatt@gmail.com