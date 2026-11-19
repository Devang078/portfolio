# Devang Sharma — Portfolio

A personal portfolio for **Devang Sharma**, a Full Stack Developer focused on Java, Spring Boot, React, FastAPI, enterprise applications, and AI/RAG systems.

The site presents Devang's professional experience, selected projects, technical skills, services, resume, and contact options in a modern, responsive interface.

## Highlights

- Full-stack and backend engineering experience
- Featured Enterprise AI / RAG platform
- Portfolio projects covering task management, real-time chat, and e-commerce
- Technical skill and service sections
- Downloadable resume
- Responsive contact section with direct email and LinkedIn links
- Web3Forms-powered contact form
- Custom metadata, favicons, Open Graph, and Twitter cards

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19 and Tailwind CSS 4
- **Language:** TypeScript
- **Animation:** Framer Motion and GSAP
- **Contact delivery:** Web3Forms
- **Linting:** ESLint

## Prerequisites

- Node.js 20.9 or later
- npm (included with Node.js)
- A Web3Forms access key, if you want the contact form to send submissions

## Run Locally

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the contact form

Create `.env.local` in the project root, or copy the provided example:

```bash
cp .env.example .env.local
```

Get a free access key from [Web3Forms](https://web3forms.com), then add it to `.env.local`:

```bash
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

The contact form will show a configuration message until this variable is set. Direct email and LinkedIn links remain available.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The portfolio reloads automatically when source files are changed.

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

To preview a production build:

```bash
npm run build
npm run start
```

Then open [http://localhost:3000](http://localhost:3000).

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Global styles and design tokens
│   ├── layout.tsx           # Root layout and page metadata
│   ├── page.tsx             # Main portfolio page composition
│   └── ...                  # Icons and Open Graph image
├── components/              # Header, hero, projects, skills, and contact sections
└── lib/
    └── data.ts              # Portfolio content and profile data

public/
├── avatar.jpg
├── portrait.jpg
├── portrait-full.jpg
└── Devang_Sharma_Resume.pdf
```

## Updating Portfolio Content

Most portfolio information is stored in `src/lib/data.ts`, including:

- Profile details and social links
- Work experience
- Project descriptions and technology stacks
- Services
- Skills

The page sections are assembled in `src/app/page.tsx`, and reusable UI sections are located in `src/components/`.
