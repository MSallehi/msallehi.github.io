#!/bin/bash

# Portfolio React Setup Script
# This script helps you set up and deploy your portfolio website

echo "🚀 Welcome to your Portfolio React Setup!"
echo "========================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Ask user what they want to do
echo ""
echo "What would you like to do?"
echo "1. Run the development server"
echo "2. Build the project"
echo "3. Deploy to GitHub Pages"
echo "4. Exit"

read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo "🚀 Starting development server..."
        npm start
        ;;
    2)
        echo "🔨 Building the project..."
        npm run build
        echo "✅ Project built successfully. Check the 'build' folder."
        ;;
    3)
        echo "🚀 Deploying to GitHub Pages..."
        
        # Check if git is initialized
        if [ ! -d ".git" ]; then
            echo "❌ Git repository not initialized. Please initialize it first."
            echo "Run: git init"
            exit 1
        fi
        
        # Check if gh-pages is installed
        if ! npm list gh-pages &> /dev/null; then
            echo "📦 Installing gh-pages..."
            npm install gh-pages --save-dev
        fi
        
        # Deploy
        npm run deploy
        echo "✅ Deployed to GitHub Pages successfully!"
        echo "📝 Don't forget to configure GitHub Pages in your repository settings:"
        echo "   - Go to your repository on GitHub"
        echo "   - Click on Settings > Pages"
        echo "   - Select 'gh-pages' branch and '/ (root)' folder"
        echo "   - Click Save"
        ;;
    4)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac