# Durga Nirmaleswaran Portfolio

A modern personal portfolio for Durga Nirmaleswaran, an MS Computer Science student at UMass Amherst working across AI/ML, NLP, RAG systems, data visualization, HCI-VIS research, large-scale data pipelines, and applied machine learning evaluation.

The site is designed to be recruiter-friendly, research-oriented, and suitable for new-grad software engineering, AI/ML, data, and research engineering roles.

## Tech stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Main sections

- Hero
- About
- Featured Experience
- Research
- Projects with category filtering
- Skills
- Publications
- Contact

## Local setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```bash
http://localhost:5173
```

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in the `dist/` folder.

## Content editing guide

Most portfolio content lives in:

```bash
src/data/portfolio.js
```

Edit this file to update:

- contact details
- social links
- experience entries
- project descriptions
- project GitHub/demo links
- skills
- publications
- research themes

The resume PDF lives at:

```bash
public/resume.pdf
```

Replace it with the latest resume PDF using the same filename, or update the `site.resume` value in `src/data/portfolio.js`.

## Design notes

The portfolio intentionally avoids fake skill bars and inflated claims. It focuses on specific evidence: real datasets, evaluation methods, research work, technical tools, and project impact.

Animations are kept subtle and include reduced-motion support for accessibility.
