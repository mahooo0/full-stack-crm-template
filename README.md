# Full Stack CRM Template

A production-ready, full-stack CRM monorepo template with NestJS backend, Next.js frontend, and a comprehensive UI component library.

## Tech Stack

**Backend:** NestJS 11, Prisma ORM, PostgreSQL, Redis, Argon2, Session-based Auth
**Frontend:** Next.js 15, React 19, TanStack Query, Zustand, Tailwind CSS 4
**Monorepo:** pnpm workspaces, Turborepo
**UI:** shadcn/ui + Radix UI + Framer Motion

## Features

- Session-based authentication with Redis store
- Flexible RBAC (Role-Based Access Control) with permissions
- User management (CRUD, search, role assignment)
- Role management with permission picker
- Drag-and-drop dashboard with resizable widgets
- AutoForm - declarative form generator from config
- DataTable with sorting, pagination, and row actions
- Filter bar with configurable filter types
- Generalized sidebar with collapsible navigation
- All UI components enhanced with Framer Motion animations
- Dark mode support via next-themes
- Component showcase app

## Project Structure

```
full-stack-crm-template/
├── apps/
│   ├── web/              # Main Next.js frontend (port 3000)
│   └── example/          # Component showcase (port 8888)
├── packages/
│   ├── ui/               # Shared UI components (shadcn + framer-motion)
│   ├── widgets/          # Dashboard widgets with DnD grid
│   ├── types/            # Shared TypeScript types
│   ├── utils/            # FetchClient, toast handler
│   ├── services/         # API service layer
│   ├── hooks/            # TanStack Query hooks
│   ├── providers/        # React providers (Query, Theme, Toast)
│   ├── config/           # Navigation, permissions config
│   ├── env/              # Environment variable schemas
│   ├── typescript-config/ # Shared TS configs
│   └── eslint-config/    # Shared ESLint configs
└── services/
    └── api/              # NestJS backend (port 3001)
```

## Quick Start

### Prerequisites

- Node.js >= 20
- pnpm >= 10.4.1
- Docker & Docker Compose (for PostgreSQL + Redis)

### Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/full-stack-crm-template.git
cd full-stack-crm-template

# Install dependencies
pnpm install

# Start databases
cd services/api
cp .env.example .env
docker compose up -d

# Run database migrations and seed
pnpm db:push
pnpm db:seed
cd ../..

# Start development
pnpm dev
```

### Default Credentials

After seeding, login with:
- **Email:** admin@example.com
- **Password:** Admin123!

## Development

```bash
# Start all apps
pnpm dev

# Start specific app
pnpm web          # Frontend at localhost:3000
pnpm api          # Backend at localhost:3001
pnpm example      # Showcase at localhost:8888

# Build all
pnpm build

# Lint
pnpm lint

# Format
pnpm format
```

## RBAC System

### System Roles

| Role | Description | Permissions |
|------|-------------|-------------|
| SuperAdmin | Full system access | All permissions |
| Admin | Administrative access | Users CRUD, Settings, Audit |
| User | Basic access | Read users, Dashboard |

### Permission Format

Permissions follow the `module:action` pattern:

- `users:read`, `users:create`, `users:update`, `users:delete`
- `roles:read`, `roles:create`, `roles:update`, `roles:delete`, `roles:assign`
- `settings:read`, `settings:update`
- `audit:read`
- `dashboard:read`

## API Documentation

Swagger UI is available at `http://localhost:3001/api` when the backend is running.

## UI Components

The `@workspace/ui` package includes:

- **Form:** AutoForm, FormDialog, FormSheet, Input, Select, Checkbox, Switch, Radio, Calendar
- **Display:** Card, Badge, Avatar, Skeleton, Separator, Tooltip
- **Layout:** Sidebar (configurable), Tabs, Accordion, ScrollArea
- **Data:** DataTable (sorting, pagination, actions), FilterBar
- **Feedback:** Dialog, Sheet, ConfirmDialog, DetailSheet, Sonner toasts
- **Navigation:** Pagination, DropdownMenu

All components support dark mode and include Framer Motion animations.

## Dashboard Widgets

The `@workspace/widgets` package provides:

- Drag-and-drop grid layout (react-grid-layout)
- Resizable widget containers
- Stat cards, charts (recharts), tables
- Add/remove widget dialog
- Persistent layout via Zustand + localStorage

## License

MIT
