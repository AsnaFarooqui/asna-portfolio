# Portfolio website for Asna Farooqui

A one-page portfolio aimed at data analyst, BI and data engineering roles in the UAE.
This file may end up in a public repository, so keep private details out of it.

## Files
- `src/App.jsx`: page layout, one component per section
- `src/components/`: Nav, Hero, Tools, Projects, ProjectCard, Experience, Skills, Education, Contact
- `src/index.css`: styles, with the colours as variables at the top
- `src/main.jsx`: entry point
- `index.html`: the Vite HTML shell (fonts link and page title)
- `public/images/`: put project screenshots here, referenced as `/images/file.png`

It is a Vite + React project. Run `npm install` once, then `npm run dev` to preview, and `npm run build` for the production files in `dist/`.

## Look
- Soft and minimalist: sage green, butter yellow, deep green text, small touches of peach
- Rounded cards, plenty of space, Figtree font
- Avoid bright or high-contrast colour blocks. An earlier bright blue version was too jarring.

## Content rules
- Every claim comes from the CV. Do not invent numbers, results or testimonials.
- AskData was a team project. Asna's largest contribution was the semantic model.
- Do not add a phone number or other personal details.
- Check screenshots for real client or patient details before adding them.

## To do
- [ ] Replace the drawing on each project card with a real screenshot, with alt text
- [ ] Add a GitHub link for each project, once that repository is cleaned up
- [ ] Decide whether to add a photo at the top
- [ ] Put the site online, for example with GitHub Pages
