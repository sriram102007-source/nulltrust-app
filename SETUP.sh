#!/bin/bash
# NullTrust Development Environment Setup

echo "🔐 NullTrust Zero-Trust Security Platform"
echo "=========================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js not found. Please install Node.js 18+"
  exit 1
fi

echo "✓ Node.js $(node -v)"
echo "✓ npm $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps

echo ""
echo "✓ Dependencies installed!"
echo ""

# Display available commands
echo "📋 Available Commands:"
echo ""
echo "Development:"
echo "  npm run dev       - Start development server (http://localhost:3000)"
echo ""
echo "Production:"
echo "  npm run build     - Build for production"
echo "  npm start         - Start production server"
echo ""
echo "Code Quality:"
echo "  npm run lint      - Run ESLint"
echo ""

echo "🚀 Quick Start:"
echo "  npm run dev"
echo ""
echo "Open http://localhost:3000 in your browser"
echo ""

echo "📖 Documentation:"
echo "  - README.md              - Main documentation"
echo "  - ARCHITECTURE.md        - Architecture overview"
echo "  - API_INTEGRATION.md     - Backend integration guide"
echo ""
