# 📁 SCIENTIA Project Structure

This document provides an overview of the clean, organized project structure for SCIENTIA.

## 🏗️ Root Directory Structure

```
ScientiaCube/
├── 📁 .github/                    # GitHub configuration files
│   ├── 📁 ISSUE_TEMPLATE/        # Issue templates for bug reports and feature requests
│   ├── 📁 workflows/             # GitHub Actions CI/CD pipeline
│   └── 📄 pull_request_template.md # PR template for better collaboration
├── 📁 attached_assets/           # Project assets and documentation
├── 📁 client/                    # React frontend application
├── 📁 scripts/                   # Setup and utility scripts
├── 📁 server/                    # Express.js backend
├── 📁 shared/                    # Shared types and schemas
├── 📄 .env                       # Environment variables (not committed)
├── 📄 .env.example               # Environment template for contributors
├── 📄 .gitignore                 # Git ignore rules
├── 📄 CHANGELOG.md               # Project version history
├── 📄 CODE_OF_CONDUCT.md         # Community behavior guidelines
├── 📄 CONTRIBUTING.md            # Development contribution guidelines
├── 📄 LICENSE                    # Proprietary License
├── 📄 PROJECT_STRUCTURE.md       # This file
├── 📄 QUICKSTART.md              # Quick start guide for developers
├── 📄 README.md                  # Main project documentation
├── 📄 ROADMAP.md                 # Development roadmap and future plans
├── 📄 SECURITY.md                # Security policy and reporting
├── 📄 components.json            # Shadcn/ui configuration
├── 📄 drizzle.config.ts          # Database ORM configuration
├── 📄 package.json               # Project dependencies and scripts
├── 📄 postcss.config.js          # PostCSS configuration
├── 📄 tailwind.config.ts         # Tailwind CSS configuration
├── 📄 tsconfig.json              # TypeScript configuration
└── 📄 vite.config.ts             # Vite build tool configuration
```

## 🔧 Key Configuration Files

### Package Management
- **`package.json`** - Project dependencies, scripts, and metadata
- **`package-lock.json`** - Locked dependency versions

### Build & Development
- **`vite.config.ts`** - Vite configuration with path aliases
- **`tsconfig.json`** - TypeScript compiler options
- **`tailwind.config.ts`** - Tailwind CSS configuration
- **`postcss.config.js`** - PostCSS processing configuration

### Database
- **`drizzle.config.ts`** - Drizzle ORM configuration
- **`shared/schema.ts`** - Database schema definitions

### UI Components
- **`components.json`** - Shadcn/ui component library configuration

## 📱 Frontend (Client)

```
client/
├── 📄 index.html                 # Main HTML template
└── 📁 src/
    ├── 📁 components/            # Reusable UI components
    │   ├── 📁 ui/               # Shadcn/ui base components
    │   ├── 📄 achievements.tsx   # User achievements component
    │   ├── 📄 header.tsx         # Main navigation header
    │   ├── 📄 hero-section.tsx   # Landing page hero section
    │   ├── 📄 learning-modules.tsx # Learning content display
    │   ├── 📄 mobile-navigation.tsx # Mobile navigation
    │   ├── 📄 navigation-header.tsx # Navigation component
    │   ├── 📄 quick-actions.tsx  # Dashboard quick actions
    │   ├── 📄 school-leaderboard.tsx # School rankings
    │   ├── 📄 upcoming-event-card.tsx # Event display cards
    │   ├── 📄 upcoming-events.tsx # Events listing
    │   └── 📄 user-communities.tsx # Community management
    ├── 📁 hooks/                 # Custom React hooks
    │   ├── 📄 use-mobile.tsx     # Mobile detection hook
    │   └── 📄 use-toast.ts       # Toast notification hook
    ├── 📁 lib/                   # Utility libraries
    │   ├── 📄 queryClient.ts     # TanStack Query configuration
    │   ├── 📄 types.ts           # TypeScript type definitions
    │   └── 📄 utils.ts           # Utility functions
    ├── 📁 pages/                 # Application pages
    │   ├── 📄 about.tsx          # About page
    │   ├── 📄 chatbot.tsx        # AI chatbot interface
    │   ├── 📄 code-repository.tsx # Code examples and resources
    │   ├── 📄 college-auth.tsx   # College authentication
    │   ├── 📄 college-dashboard.tsx # College management dashboard
    │   ├── 📄 community.tsx      # Community features
    │   ├── 📄 dashboard.tsx      # Main user dashboard
    │   ├── 📄 industry-dashboard.tsx # Industry partner dashboard
    │   ├── 📄 module-detail.tsx  # Learning module details
    │   ├── 📄 not-found.tsx      # 404 error page
    │   ├── 📄 partnerships.tsx   # Partnership information
    │   ├── 📄 sponsorship-packages.tsx # Sponsorship options
    │   ├── 📄 talent-pool.tsx    # Talent management
    │   ├── 📄 welcome.tsx        # Welcome landing page
    │   └── 📄 workshops.tsx      # Workshop management
    ├── 📄 App.tsx                # Main application component
    ├── 📄 index.css              # Global styles
    └── 📄 main.tsx               # Application entry point
```

## 🖥️ Backend (Server)

```
server/
├── 📄 db.ts                      # Database connection and configuration
├── 📄 index.ts                   # Main server entry point
├── 📄 openai.ts                  # OpenAI API integration
├── 📄 routes.ts                  # API route definitions
├── 📄 seed.ts                    # Database seeding script
├── 📄 storage.ts                 # Session storage configuration
└── 📄 vite.ts                    # Vite development server setup
```

## 🗃️ Shared Resources

```
shared/
└── 📄 schema.ts                  # Database schema definitions
```

## 🚀 Setup Scripts

```
scripts/
├── 📄 setup.sh                   # Unix/macOS setup script
└── 📄 setup.bat                  # Windows setup script
```

## 📚 Documentation Files

### Core Documentation
- **`README.md`** - Comprehensive project overview and setup instructions
- **`QUICKSTART.md`** - Fast setup guide for developers
- **`CONTRIBUTING.md`** - Detailed contribution guidelines
- **`ROADMAP.md`** - Development roadmap and future plans

### Community & Governance
- **`CODE_OF_CONDUCT.md`** - Community behavior standards
- **`SECURITY.md`** - Security policy and vulnerability reporting
- **`LICENSE`** - Proprietary License - All rights reserved

### Development
- **`CHANGELOG.md`** - Version history and change tracking
- **`PROJECT_STRUCTURE.md`** - This file, explaining the organization

## 🎯 Key Features by Directory

### Learning System
- **`client/src/pages/`** - Learning modules, dashboard, progress tracking
- **`client/src/components/learning-modules.tsx`** - Module display and interaction

### Community Features
- **`client/src/pages/community.tsx`** - Community management
- **`client/src/components/user-communities.tsx`** - Community components

### AI Integration
- **`client/src/pages/chatbot.tsx`** - AI chatbot interface
- **`server/openai.ts`** - OpenAI API integration

### Industry Portal
- **`client/src/pages/industry-dashboard.tsx`** - Industry partner features
- **`client/src/pages/talent-pool.tsx`** - Talent management
- **`client/src/pages/workshops.tsx`** - Workshop platform

## 🔒 Security & Configuration

### Environment Variables
- **`.env`** - Local environment configuration (not committed)
- **`.env.example`** - Template for contributors

### Git Configuration
- **`.gitignore`** - Excludes build outputs, dependencies, and sensitive files
- **`.github/`** - GitHub-specific configuration and workflows

## 🚀 Getting Started

1. **Quick Start**: See `QUICKSTART.md` for 5-minute setup
2. **Full Setup**: Follow `README.md` for comprehensive instructions
3. **Development**: Read `CONTRIBUTING.md` for contribution guidelines
4. **Future Plans**: Check `ROADMAP.md` for upcoming features

## 🧹 Clean Project Benefits

- **No Build Artifacts**: Build outputs are excluded from version control
- **No Temporary Files**: System and temporary files are cleaned up
- **Clear Organization**: Logical separation of concerns
- **Documentation**: Comprehensive guides for all user types
- **Collaboration Ready**: GitHub templates and workflows included
- **Professional Structure**: Industry-standard project organization

---

**This clean, organized structure makes SCIENTIA ready for professional development and proprietary software distribution! 🚀**
