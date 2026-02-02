# Ahead Tasks

**Predictive Task Interface** - AI-powered task management that anticipates your needs.

## Features

- 🧠 **AI Suggestions** - Smart task recommendations based on your patterns
- ⚡ **Energy-Aware Scheduling** - Tasks aligned with your productivity cycles
- 📊 **Focus Analytics** - Track and optimize your deep work time
- 🎯 **Priority Intelligence** - Dynamic prioritization that adapts to context

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: [Ahead UI](https://github.com/francescopesoli/ahead-ui) Design System
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Design System

This project uses **Ahead UI**, a comprehensive React component library with:
- 50+ accessible components
- Dark/light theme support
- Consistent design tokens
- Built on React Aria

## Project Structure

```
src/
├── app/
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles + tokens
├── components/       # App-specific components
├── lib/              # Utilities and helpers
└── hooks/            # Custom React hooks
```

## License

MIT
