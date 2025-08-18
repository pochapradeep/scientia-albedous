@echo off
REM SCIENTIA Project Setup Script for Windows
REM This script helps new contributors set up their development environment

echo 🚀 Welcome to SCIENTIA - Renewable Energy Learning Ecosystem!
echo Setting up your development environment...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    echo Visit: https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js detected
echo ✅ npm detected

REM Install dependencies
echo.
echo 📦 Installing dependencies...
call npm install

REM Check if .env file exists
if not exist .env (
    echo.
    echo 🔧 Creating environment configuration...
    if exist .env.example (
        copy .env.example .env >nul
        echo ✅ .env file created from template
        echo ⚠️  Please update .env with your actual configuration values
    ) else (
        echo ❌ .env.example not found. Please create .env manually.
        echo Required variables:
        echo   - DATABASE_URL
        echo   - OPENAI_API_KEY (optional for development)
    )
) else (
    echo ✅ .env file already exists
)

REM Setup database
echo.
echo 🗄️  Setting up database...
call npm run db:push >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Database schema updated successfully
) else (
    echo ⚠️  Database setup failed. Please check your DATABASE_URL in .env
    echo You can run 'npm run db:push' manually later.
)

REM Build check
echo.
echo 🔨 Checking build process...
call npm run build >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Project builds successfully
) else (
    echo ⚠️  Build failed. Please check for any compilation errors.
)

echo.
echo 🎉 Setup complete! Here's what you can do next:
echo.
echo 1. Update your .env file with your configuration
echo 2. Start the development server: npm run dev
echo 3. Open http://localhost:3000 in your browser
echo 4. Read CONTRIBUTING.md for development guidelines
echo.
echo Happy coding! 🚀
pause

