# إمارة المنطقة الشرقية — Employee Portal

A comprehensive Arabic (RTL) employee intranet portal for the Eastern Province Emirate (إمارة المنطقة الشرقية). Built with React 19, TypeScript, and Vite, powered by Material UI.

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | React 19 + TypeScript 5.9 |
| Build tool | Vite 7 |
| UI library | Material UI v7 (MUI) with RTL support |
| Routing | React Router v7 |
| Data fetching | TanStack React Query v5 |
| HTTP client | Axios (custom wrapper) |
| Forms | react-hook-form + yup |
| Charts & calendars | MUI X Charts, MUI X Date Pickers, FullCalendar |
| Rich text | TipTap (Starter Kit) |
| Drag & drop | dnd-kit |
| Notifications | notistack |

## Getting Started

### Prerequisites

- Node.js 20+
- Yarn (the lockfile is `yarn.lock`)

### Installation

```bash
yarn install
```

### Environment Variables

Create a `.env` file in the project root (see `.env.example`):

```env
VITE_API_URL=https://your-api.example.com
```

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_URL` | Yes | Base URL of the backend API |

### Running Locally

```bash
yarn dev        # start the dev server (HMR)
yarn build      # type-check (tsc -b) + production build
yarn preview    # preview the production build locally
yarn lint       # run ESLint
```

## Project Structure

```
src/
├── Components/          # Reusable UI components
│   ├── CustomTable/     # Data table with pagination & filtering
│   ├── FileInput/       # File upload with dropzone
│   ├── MarkDown/        # Markdown renderer
│   ├── RichTextEditor/  # TipTap-based rich text editor
│   └── ...              # Inputs, modals, cards, chips, etc.
├── Contexts/            # React contexts (Settings, Enums, Abilities)
├── Layouts/
│   ├── AuthLayout/      # Login page layout
│   └── MainLayout/      # App shell (navbar, drawer, account menu)
├── Pages/               # Route-level feature modules
│   ├── Dashboard/       # Summary, charts, performance & requests overview
│   ├── Services/        # My Services, Other Services, Requests
│   ├── EvidenceAndRegulations/  # Circulars, decisions, policies, rules, guidelines
│   ├── Business/        # Archive, text messages
│   ├── Authorization/   # Employees & roles (RBAC)
│   ├── News/            # Emirate & governorate news
│   ├── Settings/        # Account, appearance, security, notifications
│   ├── Login/           # OAuth login
│   ├── FAQ/             # Frequently asked questions
│   └── ...
├── Router/              # Route configuration & guards
├── services/            # API service modules (one per resource)
├── types/               # Shared TypeScript types
├── utils/
│   ├── connection/      # Axios instance & request helpers
│   ├── helpers/         # Formatting & data utilities
│   ├── hooks/           # Custom hooks (debounce, permissions, snackbar)
│   └── Providers/       # Query, MUI theme, snackbar, error boundary
├── App.tsx              # Root component & provider composition
└── main.tsx             # Application entry point
```

## Key Features

- **Authentication** — OAuth login flow with bearer-token storage and automatic 401 handling
- **RBAC** — Role/permission-based access via an Abilities context and route guards
- **Dashboard** — Performance, requests, and top-services charts with filtering
- **Tasks** — Kanban board with drag & drop (dnd-kit), subtasks, and status tracking
- **Employee Profile** — Personal, functional, salary, and document data
- **Self-services** — Vacations, requests (maintenance, technical support, work cards)
- **Other services** — Meetings, clinic appointments, hall reservations, hospitality, questionnaires, greeting cards, media coverage, notes, offers, file sharing, telephone directory, and more
- **Regulations** — Circulars, decisions, policies, rules, and guidelines
- **Rich content** — News, markdown, and rich-text editing (TipTap)
- **RTL** — Fully Arabic, right-to-left UI with MUI RTL styling

## Architecture Notes

### Data Fetching

Each feature has a dedicated service module under `src/services` using the shared Axios wrapper in `src/utils/connection/network.ts`. Requests are consumed via TanStack React Query. The wrapper:

- Attaches the bearer token from `localStorage`
- Automatically refreshes on a 401 (reloads and re-sends)
- Handles `FormData` uploads and `PUT` via `_method` spoofing

### Routing & Guards

Routes are declared with `useRoutes` in `src/Router/Router.tsx`. Feature pages are code-split with `React.lazy`. Access is protected by:

- `ProtectedRoute` — requires authentication (wraps the main layout)
- `ProtectedAuth` — redirects authenticated users away from login
- `AuthorizationBoundary` — enforces role-based access per feature

### Providers

The provider tree in `src/App.tsx` composes QueryClient, Settings, MUI theme, ErrorBoundary, and Snackbar providers. All feature pages load inside the main layout with Suspense fallback.

## Path Aliases

Configured in both `vite.config.ts` and `tsconfig.app.json`:

| Alias | Resolves to |
| --- | --- |
| `@/*` | `src/*` |
| `@Components/*` | `src/Components/*` |
| `@utils/*` | `src/utils/*` |
| `@services/*` | `src/services/*` |

## Scripts

| Script | Description |
| --- | --- |
| `yarn dev` | Start dev server with HMR |
| `yarn build` | Type-check and build for production |
| `yarn preview` | Preview the production build |
| `yarn lint` | Lint the codebase with ESLint |
