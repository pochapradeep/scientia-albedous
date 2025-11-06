# SCIENTIA - Renewable Energy Learning Ecosystem

A comprehensive gamified renewable energy learning platform targeting high school students, built with modern web technologies and AI integration.

## 🚀 Features

- **Student Portal**: Interactive learning modules, achievements, leaderboards
- **Industry Portal**: Talent pool management, workshops, partnerships
- **AI Chatbot**: scientia.ai assistant for renewable energy topics
- **Community System**: Public/private renewable energy groups
- **Gamification**: Points, badges, progress tracking, competitions
- **Multi-language Support**: English and other languages
- **Responsive Design**: Mobile-first approach with modern UI

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling
- **Shadcn/ui** component library
- **Wouter** for client-side routing
- **TanStack Query** for server state management

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **PostgreSQL** with Neon serverless database
- **Drizzle ORM** for database operations
- **Passport.js** for authentication
- **OpenAI GPT-4** integration

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database (Neon recommended)
- OpenAI API key (for chatbot functionality)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd ScientiaCube
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory:
```env
# Database Configuration
DATABASE_URL=postgresql://username:password@host:port/database

# OpenAI API Key (for AI chatbot functionality)
OPENAI_API_KEY=your_openai_api_key_here

# Optional: Node Environment
NODE_ENV=development
```

### 4. Database Setup
```bash
npm run db:push
```

### 5. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
ScientiaCube/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Application pages
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility libraries
│   │   └── main.tsx       # Application entry point
│   └── index.html         # HTML template
├── server/                 # Express.js backend
│   ├── routes/            # API route handlers
│   ├── db.ts              # Database configuration
│   ├── openai.ts          # OpenAI integration
│   └── index.ts           # Server entry point
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Database schema definitions
├── attached_assets/        # Project assets and documentation
└── package.json            # Project dependencies and scripts
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push database schema changes
- `npm run check` - TypeScript type checking

## 🔐 Authentication

The platform supports multiple user types:
- **Students**: Access learning modules and community features
- **Industry Partners**: Manage talent pool and workshops
- **College Faculty**: Oversee student programs and curriculum

## 🌍 Learning Modules

- **Solar Power Basics** (Beginner, 45min, 200 points)
- **Wind Power Systems** (Intermediate, 35min, 150 points)
- **Green Hydrogen Tech** (Advanced, 60min, 300 points)
- **Electrolyser Technology** (Advanced, 75min, 350 points)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use conventional commit messages
- Ensure all tests pass before submitting PRs
- Update documentation for new features

## 📚 API Documentation

The backend provides RESTful APIs for:
- User authentication and management
- Learning module content
- Progress tracking and achievements
- Community management
- Event and workshop coordination

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm run start
```

## 🆕 Recent Updates

### Chatbot UI Revamp (November 2025)

- Redesigned chatbot interface for a modern and intuitive experience.  
- Introduced a new feedback system for every AI response (thumbs up/down with optional comments).  
- Enhanced message rendering with improved markdown support for better readability.  

## 📄 License

This project is proprietary software owned by SCIENTIA - Renewable Energy Learning Ecosystem. 
All rights are reserved. Unauthorized use, reproduction, distribution, or modification is strictly prohibited.

For licensing inquiries, please contact SCIENTIA - Renewable Energy Learning Ecosystem.

See the [LICENSE](LICENSE) file for complete terms and conditions.

## 🙏 Acknowledgments

- Built for DPS Vizag renewable energy education initiative
- Powered by OpenAI GPT-4 technology
- Community-driven development approach

## 📞 Support

For questions or support, please open an issue in the GitHub repository or contact the development team.

---

**Made with ❤️ for renewable energy education**

