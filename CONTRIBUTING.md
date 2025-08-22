# Contributing to SCIENTIA

Thank you for your interest in contributing to SCIENTIA! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### 1. Fork and Clone
1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ScientiaCube.git
   cd ScientiaCube
   ```

### 2. Setup Development Environment
1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment template:
   ```bash
   cp .env.example .env
   ```

3. Configure your environment variables in `.env`

4. Set up the database:
   ```bash
   npm run db:push
   ```

### 3. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 4. Make Your Changes
- Follow the existing code style and patterns
- Write clear, descriptive commit messages
- Test your changes thoroughly
- Update documentation if needed

### 5. Commit and Push
```bash
git add .
git commit -m "feat: add your feature description"
git push origin feature/your-feature-name
```

### 6. Create a Pull Request
1. Go to your fork on GitHub
2. Click "New Pull Request"
3. Select the main branch as the base
4. Write a clear description of your changes
5. Submit the PR

## 📝 Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow ESLint rules
- Use Prettier for code formatting
- Write meaningful variable and function names
- Add JSDoc comments for complex functions

### Commit Message Convention
We use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

### Testing
- Write tests for new functionality
- Ensure all existing tests pass
- Test on different browsers and devices
- Test the API endpoints

### Database Changes
- Use Drizzle migrations for schema changes
- Test migrations on a copy of production data
- Document any breaking changes

## 🏗️ Project Structure

### Frontend (React + TypeScript)
- `client/src/components/` - Reusable UI components
- `client/src/pages/` - Application pages
- `client/src/hooks/` - Custom React hooks
- `client/src/lib/` - Utility functions and configurations

### Backend (Express + TypeScript)
- `server/routes/` - API route handlers
- `server/` - Server configuration and middleware
- `shared/schema.ts` - Database schema definitions

### Key Files
- `package.json` - Dependencies and scripts
- `vite.config.ts` - Vite configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push database schema changes
- `npm run check` - TypeScript type checking

## 🔧 Development Workflow

### 1. Daily Development
1. Pull latest changes: `git pull origin main`
2. Create feature branch: `git checkout -b feature/name`
3. Make changes and test locally
4. Commit changes with conventional commit messages
5. Push and create PR

### 2. Code Review Process
1. All PRs require at least one review
2. Address review comments promptly
3. Ensure CI checks pass
4. Merge only after approval

### 3. Release Process
1. Create release branch from main
2. Update version numbers
3. Run full test suite
4. Deploy to staging environment
5. Create GitHub release

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Description** - Clear description of the issue
2. **Steps to Reproduce** - Detailed steps to recreate the bug
3. **Expected vs Actual Behavior** - What you expected vs what happened
4. **Environment** - OS, browser, Node.js version
5. **Screenshots** - If applicable
6. **Console Logs** - Any error messages

## 💡 Feature Requests

For feature requests:

1. **Clear Description** - What you want to achieve
2. **Use Case** - How this feature would be used
3. **Mockups/Wireframes** - Visual representation if possible
4. **Priority** - High/Medium/Low priority level

## 📚 Learning Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Express.js](https://expressjs.com/)
- [Drizzle ORM](https://orm.drizzle.team/)

## 🆘 Getting Help

- **GitHub Issues** - For bugs and feature requests
- **GitHub Discussions** - For questions and general discussion
- **Pull Requests** - For code contributions

## 📄 License

By contributing to SCIENTIA, you agree that your contributions will be subject to the proprietary license terms and that all intellectual property rights remain with SCIENTIA - Renewable Energy Learning Ecosystem.

---

Thank you for contributing to SCIENTIA! 🚀

