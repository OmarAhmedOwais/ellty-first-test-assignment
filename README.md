# Glow Garden - Client-Only React App

A clean, modern React application with TypeScript, Vite, and TailwindCSS.

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Routing**: React Router 6 (SPA mode)
- **Styling**: TailwindCSS 3
- **UI Components**: Radix UI + Custom Components
- **Icons**: Lucide React
- **Testing**: Vitest

## Project Structure

```
src/                      # React SPA frontend
├── pages/                # Route components
│   ├── Index.tsx         # Home page
│   └── NotFound.tsx      # 404 page
├── components/           # Reusable components
│   ├── ui/              # Pre-built UI component library (Radix UI based)
│   ├── SelectionCard.tsx
│   ├── SelectionList.tsx
│   ├── CheckboxButton.tsx
│   ├── ActionButton.tsx
│   ├── Divider.tsx
│   └── CheckmarkIcon.tsx
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── App.tsx              # App entry point with routing
└── global.css           # TailwindCSS + global styles
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm, yarn, or pnpm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:8080`

### Build

Build for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

### Other Commands

```bash
# Run tests
npm test

# Type checking
npm run typecheck

# Format code
npm run format.fix
```

## Key Features

### Routing

- Routes are defined in `client/App.tsx`
- `Index.tsx` is the home page
- Add new routes in the `Routes` component

### Styling

- **Primary**: TailwindCSS 3 utility classes
- **Theme**: Configure in `client/global.css`
- **Components**: Pre-built UI components in `client/components/ui/`
- **Utility**: `cn()` function for conditional classes

### Path Aliases

- `@/*` - Maps to `./src/*`

Example:
```typescript
import { Button } from "@/components/ui/button";
import { SelectionCard } from "@/components/SelectionCard";
```

## Custom Components

The project includes reusable custom components:

- **SelectionCard** - Container card with styling
- **SelectionList** - List with checkboxes and "select all"
- **CheckboxButton** - Reusable checkbox component
- **ActionButton** - Styled button component
- **Divider** - Horizontal divider line
- **CheckmarkIcon** - SVG checkmark icon

## License

Private project
