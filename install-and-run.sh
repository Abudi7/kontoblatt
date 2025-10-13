#!/bin/bash

echo "📘 Kontoblatt - Customer Invoice Application Setup"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v16 or higher) first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm version: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo ""
    echo "⚠️  Environment file not found. Creating from template..."
    cp env.example .env
    echo "📝 Please edit .env file and add your 1Tool API key:"
    echo "   REACT_APP_1TOOL_API_KEY=your_actual_api_key_here"
    echo ""
    echo "Press Enter to continue after updating .env file..."
    read
fi

echo ""
echo "🚀 Starting development server..."
echo "The application will open at http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm start










