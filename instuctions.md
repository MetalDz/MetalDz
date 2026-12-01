# AGENTS.md — Portfolio Design & Engineering Instructions

You are upgrading the personal portfolio of **Fares Mekherbeche** (`AI Full-Stack Engineer` & Creator of `@alpha.consultings/eloquent-orm.js`) in a **Vite + React + TypeScript + Tailwind CSS** codebase.

---

## 1. Design Philosophy & Visual Direction
- **Aesthetic:** Minimalist Swiss-editorial engineering portfolio—clean typography, crisp 1px borders (`border-stroke-accent`), structured grid alignment, and high contrast.
- **No Clutter:** Avoid generic gradients, heavy drop shadows, neon glows, or unnecessary animations. Rely on whitespace, typography hierarchy, and subtle 150ms–200ms border/surface transitions.
- **Existing Design Tokens:** Strictly preserve and use the project's existing Tailwind theme tokens (`bg-charcoal`, `bg-fill`, `bg-brand`, `text-charcoal`, `text-text-weak`, `border-stroke-accent`, `border-accent`, `font-poppins`, `max-w-site`) and ensure every component supports both `theme === 'light'` and `theme === 'dark'`.

---

## 2. Specific V1 → Pro Upgrades Required

### A. Global Branding & Copy Fixes
1. **Consistent Name:** Ensure both the `<Header />` and `<Hero />` `<h1>` render **`FARES MEKHERBECHE`** (never reversed).
2. **Fix Typo:** Under Education (`National Specialized Institute of Vocational Training`), ensure **`Vocational`** is spelled accurately.
3. **Data-Driven Architecture:** Keep all personal info, projects, skills, experience, education, and contact links centralized in a typed data file (`src/data/portfolioData.ts`) so adding new projects or roles only requires pushing an object to an array.

### B. `<Hero />` Section
- Add two sharp, editorial call-to-action buttons below the summary paragraph:
  1. Primary button (`bg-brand text-white uppercase tracking-[0.12em]`): Scrolls smoothly to `#projects` (`Featured Project`) or downloads `/cv.pdf`.
  2. Secondary button (`border border-accent uppercase tracking-[0.12em]`): Opens `https://github.com` in a new tab.
- Keep the right-side metadata column (`Based in`, `Birthdate` / `Focus`, `Languages`) neatly aligned to the baseline grid.

### C. `<ProjectSection />` (Featured Project Split Card)
- Upgrade `@alpha.consultings/eloquent-orm.js` into a **2-column responsive split card** (`lg:grid-cols-[1.15fr_1fr]`):
  - **Left Column:**
    - Live badges fetched dynamically via `usePackageStats` (`https://npmjs.org` and `https://github.com`) with graceful fallback (`npm v1.3.0`).
    - Package title, concise description highlighting native `morphTo` polymorphic relations across SQL & MongoDB.
    - Interactive `$ npm i @alpha.consultings/eloquent-orm.js` command bar with a working **Copy** button (`navigator.clipboard.writeText` + `"Copied"` feedback state).
    - Action buttons: **View NPM**, **Documentation** (`https://mintlify.app`), and **GitHub**.
  - **Right Column:**
    - Clean, dark-charcoal TypeScript code preview card (`RoleAssignment.ts`) demonstrating a concise `morphTo('assignable')` model and query snippet.

### D. `<SkillsSection />` (Balanced Bento Grid)
- Eliminate empty right-hand whitespace on desktop by arranging skill categories (*AI Engineering & Agentic Workflows*, *Languages & Frameworks*, *Databases & APIs*, *Architecture, Agile & Methodologies*, *DevOps & Developer Tools*, *Design & Multimedia*) into a balanced **2-column or 3-column grid** (`md:grid-cols-2 lg:grid-cols-3`).
- Place the **Languages** block (*Arabic: Native*, *English: Upper-Intermediate (B2/B+)*, *French: Elementary (A2)*, *Spanish: Elementary (A1)*) as a clean full-width horizontal strip beneath the skill cards.

### E. `<ExperienceSection />` & `<EducationSection />`
- Visually separate **Internships** from regular full-time/freelance roles with clear top spacing (`mt-10 pt-6 border-t border-stroke-accent`) or a distinct `Internship` badge so it never looks attached to the preceding job.
- Ensure `<EducationSection />` cards have equal height (`h-full`) and consistent internal padding across the 2x2 grid.

### F. `<ContactSection />` & `<Footer />`
- Include clickable cards/links for **LinkedIn**, **GitHub**, **NPM**, **Mintlify Docs**, **WhatsApp**, and **Email** (`fares-mekherbeche@hotmail.com`) with a one-click **Copy Email** interaction.

---

## 3. Code Quality & Verification Rules
- Use strict TypeScript interfaces with zero `any` types.
- Ensure all external links include `target="_blank" rel="noreferrer"`.
- Verify responsive layouts on mobile (`375px`), tablet (`768px`), and desktop (`1280px+`), and confirm both Light and Dark themes have accessible contrast before finishing.
- Run `npm run build` (`tsc && vite build`) to guarantee zero TypeScript or bundling errors.
