# Portfolio website for Asna Farooqui

A one-page portfolio aimed at data analyst, BI and data engineering roles in the UAE.
This file may end up in a public repository, so keep private details out of it.

## Files
- `src/App.jsx`: page layout, one component per section
- `src/components/`: Nav, Hero, Strengths, Projects, ProjectCard, Experience, Skills, Education, Contact, and Reveal (the scroll fade-in wrapper)
- `src/index.css`: styles, with the colours as variables at the top
- `src/main.jsx`: entry point
- `index.html`: the Vite HTML shell (fonts link and page title)
- `public/images/`: the photo is `public/images/asna.png` (background removed, circular face crop, shown in a circle; if it's missing, initials show), and project screenshots go here too, referenced as `/images/file.png`
- Icons come from `lucide-react`. Note that this library has no brand logos, so LinkedIn uses a text link with an arrow.

It is a Vite + React project. Run `npm install` once, then `npm run dev` to preview, and `npm run build` for the production files in `dist/`.

## Look
- Soft and minimalist: sage green, butter yellow, deep green text, small touches of peach
- Headings in Fraunces (serif), body text in Figtree
- Avoid the stock "AI landing page" feel: no abstract illustrations, no decorative blobs. Visuals should show real work or real facts.
- Avoid bright or high-contrast colour blocks. An earlier bright blue version was too jarring.
- Motion is subtle: fade-in on scroll and small hover lifts. Everything turns off under reduced motion.

## Structure
- Hero with photo and availability
- Strengths: four strengths, each linked to the project or role that proves it
- Projects, alternating text and visual
- Experience, Skills (tools grouped by area), Education, Outside work (interests from Asna), Contact

## Content rules
- Every claim comes from the CV. Do not invent numbers, results or testimonials.
- AskData was a team project. Asna's largest contribution was the semantic model.
- Do not add a phone number or other personal details.
- Check screenshots for real client or patient details before adding them.

## To do
- [ ] Replace the project visuals with real screenshots, with alt text (check for client or patient data first)
- [ ] Add GitHub links for the healthcare dashboard (no repository found yet) and AskData (team repository; needs a cleanup first)
- [ ] Put the site online, for example with GitHub Pages
