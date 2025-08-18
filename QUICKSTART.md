# 🚀 SCIENTIA Quick Start Guide

Get SCIENTIA up and running in 5 minutes! This guide is perfect for developers who want to quickly explore the project.

## ⚡ Super Quick Start

### 1. Clone and Setup
```bash
git clone <your-repo-url>
cd ScientiaCube
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env
# Edit .env with your database URL
```

### 3. Start Development
```bash
npm run dev
# Open http://localhost:3000
```

**That's it!** 🎉

---

## 🔧 Detailed Setup

### Prerequisites
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **npm** - Usually comes with Node.js
- **PostgreSQL Database** - [Neon](https://neon.tech) (free tier available)

### Step-by-Step

#### 1. Clone Repository
```bash
git clone <your-repo-url>
cd ScientiaCube
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Environment Configuration
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# Required: Your PostgreSQL database URL
DATABASE_URL=postgresql://username:password@host:port/database

# Optional: OpenAI API key for chatbot
OPENAI_API_KEY=your_key_here

# Optional: Custom port (defaults to 3000)
PORT=3000
```

#### 4. Database Setup
```bash
npm run db:push
```

#### 5. Start Development Server
```bash
npm run dev
```

#### 6. Open in Browser
Navigate to `http://localhost:3000`

---

## 🎯 What You'll See

### Welcome Page
- **Student Login** - Access learning modules and community
- **Industry Login** - Manage talent pool and workshops
- **Guest Mode** - Explore without authentication

### Key Features to Explore
- **Learning Modules** - Solar, Wind, Green Hydrogen, Electrolysers
- **AI Chatbot** - Hydro AI assistant (needs OpenAI key)
- **Community System** - Public/private renewable energy groups
- **Gamification** - Points, badges, leaderboards
- **Workshop Platform** - Create and manage educational workshops

---

## 🛠️ Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:push      # Push schema changes
npm run check        # TypeScript type checking

# Setup (macOS/Linux)
./scripts/setup.sh   # Automated setup script

# Setup (Windows)
scripts\setup.bat    # Automated setup script
```

---

## 🔍 Troubleshooting

### Common Issues

#### "DATABASE_URL must be set"
- Check your `.env` file exists
- Verify database connection string
- Ensure database is accessible

#### "Port already in use"
- Change port in `.env` file
- Or kill existing process: `lsof -ti:3000 | xargs kill`

#### Build errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run check`

#### Database connection issues
- Verify database credentials
- Check firewall/network access
- Test connection with `psql` or database client

### Getting Help
- 📖 Read [CONTRIBUTING.md](CONTRIBUTING.md)
- 🐛 Report bugs via [GitHub Issues](https://github.com/your-repo/issues)
- 💬 Ask questions in [GitHub Discussions](https://github.com/your-repo/discussions)

---

## 🚀 Next Steps

### For Contributors
1. Read [CONTRIBUTING.md](CONTRIBUTING.md)
2. Check [ROADMAP.md](ROADMAP.md) for upcoming features
3. Pick an issue from GitHub Issues
4. Create a feature branch and start coding!

### For Users
1. Explore the different portals (Student/Industry)
2. Try the learning modules
3. Join communities and participate in events
4. Provide feedback and suggestions

---

## 📚 Additional Resources

- **Project Overview**: [README.md](README.md)
- **Development Guidelines**: [CONTRIBUTING.md](CONTRIBUTING.md)
- **Project Roadmap**: [ROADMAP.md](ROADMAP.md)
- **API Documentation**: Check server routes for endpoints
- **Component Library**: Explore `client/src/components/`

---

**Welcome to SCIENTIA! 🌱⚡**

Ready to revolutionize renewable energy education? Let's build something amazing together!

