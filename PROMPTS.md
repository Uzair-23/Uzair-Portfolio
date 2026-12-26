# Portfolio build prompts

Paste one prompt at a time, in order. Check the result in the browser and commit before moving on.

## Setup (you do this)
```
portfolio/
  AGENTS.md
  PROMPTS.md
  .agents/skills/        # optional skills
  reference/             # your two screenshots
  public/
    banner.mp4
    banner-poster.jpg    # a frame from the video
    pfp.png
```

## 0. Understand
```
Read AGENTS.md and view the images in /reference. Do not write code yet. Summarize the plan, list anything unclear or missing, and check that public/banner.mp4 and public/pfp.png exist.
```

## 1. Scaffold
```
Do Phase 1 from AGENTS.md. This folder is not empty, so scaffold Next.js in a temporary subfolder and move the files to the root. Do not overwrite AGENTS.md, PROMPTS.md, public/, reference/ or .agents/, including with any AGENTS.md the scaffolder generates. Initialize git. Show me the file tree, run lint, typecheck and build, then stop.
```

## 2. Hero
```
Do Phase 2: banner, avatar, control row, identity, about, buttons and social icons. Match the first reference screenshot for layout and spacing. Use my exact content from AGENTS.md. Run checks, tell me how to preview at 375px and 1280px, then stop.
```

## 3. Tech stack and projects
```
Do Phase 3: tech marquee and projects section with the list/grid toggle. Match the second reference screenshot. Use simple placeholder covers for now. Run checks, then stop.
```

## 4. Project pages and covers
```
Do Phase 4: /projects/[slug] pages and original SVG covers, one per project, each showing that project's real architecture. Use only facts from AGENTS.md and list anything you could not fill. Run checks, then stop.
```

## 5. Experience, contact, dock
```
Do Phase 5: experience timeline, contact footer and floating dock. Do not write bullet points for Jio. Check that the dock never covers content on mobile. Run checks, then stop.
```

## 6. Quality
```
Do Phase 6. Audit accessibility, keyboard navigation, reduced motion, responsiveness from 320px to 1440px, SEO and performance. Run Lighthouse on a production build if you can; if not, tell me how. List the issues first, wait for my approval, then fix them.
```

## 7. Final review
```
Compare the site with AGENTS.md section by section and with the reference screenshots. Report every mismatch, broken link, TODO and invented claim. Do not change anything yet.
```

## 8. Deploy
```
Do Phase 7. First confirm that no secrets are committed and that reference/ is in .gitignore. Give me the steps to push to GitHub and import into Vercel. Do not push or deploy until I approve.
```

## Fix-up prompts
**Design is off**
```
Compare the [section] with the screenshot in /reference. List the differences in spacing, size, font and color, then fix only that section.
```
**Something broke**
```
[Paste the error.] Find the root cause and explain it before editing. Make the smallest fix, then run the checks.
```
**Changing content**
```
Update [item] in src/content/ only. Do not touch components or styling.
```
