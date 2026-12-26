# My Experience Portfolio - Project Reference

## Project Overview

Personal portfolio website for Nhat Tran showcasing marketing operations expertise, professional experience, and projects.

- **URL:** https://www.nhattran.me
- **Framework:** Next.js 16.0.9 (React 19)
- **Styling:** Tailwind CSS v4 + shadcn/ui components
- **Deployment:** Vercel

## Project Structure

```
app/
├── page.jsx             # Main portfolio (About, Experience, Projects tabs)
├── summary/page.jsx     # Recruiter-friendly printable summary
├── opengraph-image.jsx  # Social share image, rendered at build time
├── globals.css          # Design tokens and all component styles
└── layout.jsx           # Root layout, font loading, theme provider

lib/
├── content.js           # ALL site copy. Edit text here, not in the pages
└── typeset.js           # Curly apostrophes and en dashes at render time

assets/fonts/            # Jost TTFs used only by the share image (OFL)
components/
├── ui/                  # shadcn/ui components (not used by the two pages)
└── theme-provider.jsx   # Dark/light theme support
```

## Current Design System (Updated Dec 2026)

Editorial layout modelled on The New Yorker and The Atlantic, set in a single sans serif.

### Direction
- Centred nameplate under a 4px black top rule, double rule above the section tabs
- About reads as a feature article: red rubric, headline, subheading, credential line, reading column, "By the numbers" side column
- Experience is a single centred column of entries
- Projects is a "front page": first project is a centred lead story, the rest run in two columns divided by hairlines
- Hairline rules instead of cards. No boxes, no shadows, no pills

### Color Tokens
Defined in `globals.css` in three tiers (constants → semantic → shadcn mappings). Themes switch only the semantic tier.

| Token | Light | Dark |
|-------|-------|------|
| `--paper` | `#ffffff` | `#121212` |
| `--ink` | `#121212` | `#f2f2f2` |
| `--ink-soft` | `#3d3d3d` | `#cfcfcf` |
| `--ink-mute` | `#666666` | `#9e9e9e` |
| `--rule` | `#d9d9d9` | `#2e2e2e` |
| `--signal` (red rubrics) | `#c8102e` | `#f2586a` |

Red is used only for rubrics and the "Result" label. All text passes WCAG AA (lowest pair is 5.7:1).

### Typography
- One family: Jost (variable, loaded with `next/font`), exposed as `--font-sans`
- Headlines at regular weight, role and project titles at 500
- Labels: 12px, weight 500, uppercase, 0.14em tracking (`.rubric` red, `.kicker` grey)
- Fluid type scale in `--step-*` tokens. Body is 17 to 19px
- Reading column is `--measure` (38rem), about 63 characters per line
- No italics and no drop cap (both were dropped when the serif was replaced)

### Layout Classes
`.frame` (page width), `.column` (40rem centred), `.feature-head`, `.feature-grid`, `.story`, `.numbers`, `.dept` / `.dept-head`, `.index-grid`, `.entry`, `.points`, `.toolline`, `.river`, `.story-card`, `.lead-story`, `.btn` (`-solid`, `-quiet`, `-icon`), `.sheet*` (summary page).

### Behaviour
- Border radius is 2px everywhere
- Motion: one staggered rise on the masthead, a 220ms fade between tabs, all disabled under `prefers-reduced-motion`
- Theme follows the system by default. The toggle cycles System, Light, Dark
- Tabs are real ARIA tabs with arrow, Home and End keys, and keep the URL hash in sync
- Touch targets are at least 44px
- Print styles override the tokens so the summary prints black on white on two letter pages

### History
- Jan 2026: cream and terracotta replaced with cool slate blue and Geist
- Dec 2026: full redesign to the editorial layout above. A Swiss grotesk version and a Garamond serif version were both tried and rejected in favour of the editorial layout in Jost

## Development

```bash
npm run dev    # Start dev server (localhost:3000)
npm run build  # Production build
npm run lint   # ESLint
```

## Next Steps & Suggestions

- [ ] Add a favicon that matches the new black, white and red scheme
- [ ] Add metrics to more project cards where they can be confirmed
- [ ] Remove unused dependencies (most Radix packages, recharts) and the unused `components/ui/` files
- [ ] Upgrade Next.js to clear the `npm audit` advisories
- [ ] Install ESLint so `npm run lint` works

## Design Guidelines Reference

When making design changes, reference:
- `/Users/nhattran/documents/projects/claude-skills/skills/frontend/frontend-design-complete/SKILL.md`
- `/Users/nhattran/documents/projects/claude-skills/skills/frontend/design-styles/references/design-styles-comprehensive-reference.md`

### Key Patterns to Avoid (AI Slop)
- Cream/off-white backgrounds (`#f8f6f3` type)
- Terracotta/coral accents (`#c45c48` type)
- Generous rounded corners (12-16px+)
- Warm shadows with colored tints
- The "cozy webapp" aesthetic

### Recommended Approaches
- Neutral or cool color temperatures
- Sharp geometry (0-6px radius)
- High contrast
- Distinctive typography
- Stay inside the committed direction (editorial) rather than mixing styles

## Contact & Links

- **Email:** nhatmobile@gmail.com
- **LinkedIn:** linkedin.com/in/nt-tran/
- **GitHub:** github.com/nhatmobile1
