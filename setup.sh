#!/bin/bash

# Setup Script for SaluLink Clinical Analysis System
# This script installs all dependencies

echo "🏥 SaluLink Clinical Analysis System - Setup"
echo "============================================"
echo ""

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check for Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ Python version: $(python3 --version)"
echo ""

# Install Frontend Dependencies
echo "📦 Installing frontend dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi
echo "✅ Frontend dependencies installed"
echo ""

# Setup Backend
echo "🐍 Setting up Python backend..."
cd backend

# Create virtual environment
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install Python dependencies
echo "Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "❌ Failed to install Python dependencies"
    exit 1
fi
echo "✅ Backend dependencies installed"

cd ..

# Copy CSV files to public directory
echo ""
echo "📋 Setting up data files..."
mkdir -p public
cp "Cardiovascular and Endocrine Conditions.csv" public/ 2>/dev/null
cp "Cardiovascular and Endocrine Medicine.csv" public/ 2>/dev/null
cp "Cardiovascular and Endocrine Treatments.csv" public/ 2>/dev/null
echo "✅ Data files copied to public directory"

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "To start the application, run:"
echo "  ./start-dev.sh"
echo ""
echo "Or manually start both servers:"
echo "  Terminal 1: cd backend && source venv/bin/activate && python app.py"
echo "  Terminal 2: npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser"

