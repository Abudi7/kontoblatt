#!/bin/bash

echo "🚀 Starting Kontoblatt Demo Application"
echo "======================================"

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file for demo mode..."
    cp env.example .env
fi

echo "✅ Starting development server in demo mode..."
echo "🌐 The application will open at http://localhost:3000"
echo ""
echo "💡 Demo Features:"
echo "   - Search for customers (try: John, Sarah, Mike, Emily, David)"
echo "   - Filter invoices by date and status"
echo "   - Preview and download PDF invoices"
echo "   - Generate Kontoblatt summary reports"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm start










