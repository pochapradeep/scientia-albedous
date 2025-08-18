#!/bin/bash

# SCIENTIA Project Setup Script
# This script helps new contributors set up their development environment

set -e

echo "🚀 Welcome to SCIENTIA - Renewable Energy Learning Ecosystem!"
echo "Setting up your development environment..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    echo "Please update Node.js to continue."
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm $(npm -v) detected"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Check if .env file exists
if [ ! -f .env ]; then
    echo ""
    echo "🔧 Creating environment configuration..."
    if [ -f .env.example ]; then
        cp .env.example .env
        echo "✅ .env file created from template"
        echo "⚠️  Please update .env with your actual configuration values"
    else
        echo "❌ .env.example not found. Please create .env manually."
        echo "Required variables:"
        echo "  - DATABASE_URL"
        echo "  - OPENAI_API_KEY (optional for development)"
    fi
else
    echo "✅ .env file already exists"
fi

# Setup database
echo ""
echo "🗄️  Setting up database..."
if npm run db:push &> /dev/null; then
    echo "✅ Database schema updated successfully"
else
    echo "⚠️  Database setup failed. Please check your DATABASE_URL in .env"
    echo "You can run 'npm run db:push' manually later."
fi

# Build check
echo ""
echo "🔨 Checking build process..."
if npm run build &> /dev/null; then
    echo "✅ Project builds successfully"
else
    echo "⚠️  Build failed. Please check for any compilation errors."
fi

echo ""
echo "🎉 Setup complete! Here's what you can do next:"
echo ""
echo "1. Update your .env file with your configuration"
echo "2. Start the development server: npm run dev"
echo "3. Open http://localhost:3000 in your browser"
echo "4. Read CONTRIBUTING.md for development guidelines"
echo ""
echo "Happy coding! 🚀"

