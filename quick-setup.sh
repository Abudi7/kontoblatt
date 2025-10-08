#!/bin/bash

# 🚀 Kontoblatt Invoice Application - Quick Setup Script
# This script automates the installation and setup process

echo "🚀 Starting Kontoblatt Invoice Application Setup..."
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version $NODE_VERSION is too old. Please upgrade to v16+."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies. Please check your internet connection and try again."
    exit 1
fi

echo "✅ Dependencies installed successfully!"

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp env.example .env
    echo "✅ .env file created from template"
    echo "⚠️  IMPORTANT: Please edit .env file and add your 1Tool API key!"
    echo "   Get your API key from: https://my.1tool.com/suite/api/docs#/"
    echo "   Edit .env file and replace 'your_api_key_here' with your actual API key"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🎉 Setup completed successfully!"
echo "=================================================="
echo ""
echo "📋 Next steps:"
echo "1. Edit .env file and add your 1Tool API key"
echo "2. Run: npm start"
echo "3. Open your browser to: http://localhost:3000"
echo ""
echo "🔑 Get your API key from: https://my.1tool.com/suite/api/docs#/"
echo ""
echo "📖 For detailed instructions, see: INSTALLATION_GUIDE.md"
echo ""
echo "🚀 Ready to start the application!"

