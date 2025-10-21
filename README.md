# Microfrontend Architecture with Vite + React

A complete microfrontend setup using Vite Module Federation, React, and TypeScript.

## Architecture

- **Shell (Container)**: Main app that hosts the microfrontends (port 5010)
- **Visitor App**: Shopping cart interface for customers (port 5001)
- **Admin App**: Product management interface (port 5002)

## Features

- ✅ Full isolation - each app has its own dependencies and config
- ✅ Module Federation for runtime integration
- ✅ Shared event bus for cross-app communication
- ✅ HMR (Hot Module Replacement) in dev mode
- ✅ Standalone and integrated modes
- ✅ TypeScript support

## Quick Start

```bash
# Install all dependencies
npm run install:all

# Run integrated mode (builds remotes, then starts all apps)
npm run dev

# This will:
# 1. Build visitor and admin apps (one-time)
# 2. Serve them in preview mode (ports 5001, 5002)
# 3. Start shell in dev mode with HMR (port 5010)
```

**Access the app:** http://localhost:5010

**Note:** The remote apps (visitor/admin) run in preview mode for Module Federation compatibility. The shell has full HMR support. To develop individual apps standalone, use:

```bash
npm run dev:visitor  # http://localhost:5001
npm run dev:admin    # http://localhost:5002
```

👉 **New to this project?** Check out [QUICKSTART.md](QUICKSTART.md) for a step-by-step walkthrough!

## Build for Production

```bash
# Build all apps
npm run build

# Preview production build
npm run preview
```

## Communication

Apps communicate via a shared EventBus:
- Admin adds products → Visitor sees them in the catalog
- Visitor adds to cart → Cart count updates across apps
- Events: `product:added`, `cart:updated`

## Documentation

- ✅ [CHECKLIST.md](CHECKLIST.md) - Step-by-step setup verification
- 📖 [QUICKSTART.md](QUICKSTART.md) - Get started in 2 minutes
- 🔧 [SETUP.md](SETUP.md) - Detailed setup instructions
- 💻 [DEVELOPMENT.md](DEVELOPMENT.md) - Development guide and best practices
- 📚 [EXAMPLES.md](EXAMPLES.md) - Code examples and use cases
- 🐛 [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Common issues and solutions
- 📋 [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) - Architecture deep dive

## Project Structure

```
.
├── packages/
│   ├── shell/              # Container app (port 5010)
│   │   ├── src/
│   │   │   ├── App.tsx     # Main shell with navigation
│   │   │   └── main.tsx
│   │   ├── vite.config.ts  # Module Federation config
│   │   └── package.json
│   │
│   ├── visitor/            # Visitor microfrontend (port 5001)
│   │   ├── src/
│   │   │   ├── App.tsx     # Shopping interface
│   │   │   ├── components/
│   │   │   │   ├── Cart.tsx
│   │   │   │   └── ProductList.tsx
│   │   │   └── main.tsx
│   │   ├── vite.config.ts  # Exposes VisitorApp
│   │   └── package.json
│   │
│   ├── admin/              # Admin microfrontend (port 5002)
│   │   ├── src/
│   │   │   ├── App.tsx     # Admin interface
│   │   │   ├── components/
│   │   │   │   ├── ProductForm.tsx
│   │   │   │   └── ProductManager.tsx
│   │   │   └── main.tsx
│   │   ├── vite.config.ts  # Exposes AdminApp
│   │   └── package.json
│   │
│   └── shared/             # Shared utilities
│       ├── eventBus.ts     # Cross-app communication
│       └── types.ts        # Shared TypeScript types
│
├── package.json            # Root scripts
├── README.md
└── SETUP.md

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    Shell App (5010)                     │
│  ┌─────────────────────────────────────────────────┐   │
│  │         Navigation & Integration Layer          │   │
│  └─────────────────────────────────────────────────┘   │
│                          │                              │
│         ┌────────────────┴────────────────┐             │
│         │                                 │             │
│    ┌────▼─────┐                     ┌────▼─────┐       │
│    │ Visitor  │                     │  Admin   │       │
│    │   App    │◄────EventBus───────►│   App    │       │
│    └──────────┘                     └──────────┘       │
└─────────────────────────────────────────────────────────┘

Standalone Mode:
┌──────────────┐         ┌──────────────┐
│ Visitor:5001 │◄───────►│ Admin:5002   │
└──────────────┘ Events  └──────────────┘
```
