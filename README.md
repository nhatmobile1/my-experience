# My Experience Portfolio

A modern, responsive portfolio website showcasing professional experience, skills, and projects. Built with Next.js 16 and styled with Tailwind CSS v4.

## Features

- **Editorial Design** - Magazine-style layout with a centred nameplate, red rubrics and hairline rules
- **Dark/Light Theme Toggle** - Follows the system setting, with a System / Light / Dark switch
- **Responsive Design** - Mobile-first approach that works on all devices
- **Professional Summary** - Dedicated page for recruiters that prints on two pages
- **Experience Timeline** - Chronological display of work history
- **Project Showcase** - Highlighting key projects and achievements
- **Skills Overview** - Comprehensive list of technical and professional skills

## Tech Stack

- **Framework**: Next.js 16.0.3 (with Turbopack)
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom components with Radix UI primitives
- **Icons**: Lucide React
- **Theme**: next-themes for dark mode support
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ or npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nhatmobile1/my-experience.git
cd my-experience
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
my-experience/
├── app/                     # Next.js App Router
│   ├── globals.css          # Design tokens and component styles
│   ├── layout.jsx           # Root layout, fonts and theme provider
│   ├── page.jsx             # Home page (About, Experience, Projects)
│   ├── opengraph-image.jsx  # Social share image
│   └── summary/
│       └── page.jsx         # Recruiter summary page
├── assets/fonts/            # Font files for the share image
├── components/
│   └── ui/                  # Reusable UI components (shadcn/ui)
├── hooks/                   # Custom React hooks
│   ├── use-mobile.jsx       # Mobile viewport detection
│   └── use-toast.jsx        # Toast notifications
├── lib/
│   ├── content.js           # All site copy
│   ├── typeset.js           # Typographic clean-up at render time
│   └── utils.jsx            # Helper functions and utilities
├── public/                  # Static assets (images, icons)
└── next.config.mjs          # Next.js configuration
```

## Design

The layout is modelled on print magazines: a centred nameplate, small red section labels, a single reading column, and hairline rules instead of cards.

- **Typeface**: Jost for everything, loaded with `next/font`
- **Colors**: ink `#121212` on white, with one red accent `#c8102e` (dark mode: `#f2f2f2` on `#121212`, accent `#f2586a`)
- **Tokens**: colors, spacing and the type scale are CSS variables at the top of `app/globals.css`
- **Content**: all copy lives in `lib/content.js`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server

## Deployment

This project is configured for deployment on Vercel with automatic deployments from the main branch.

The `assetPrefix` is environment-aware:
- **Development**: Assets load from localhost
- **Production**: Assets load from Vercel CDN

## License

This project is personal portfolio property of Nhat Tran.

## Contact

- Email: nhatmobile@gmail.com
- LinkedIn: [linkedin.com/in/nt-tran](https://www.linkedin.com/in/nt-tran/)
- GitHub: [github.com/nhatmobile1](https://github.com/nhatmobile1)
