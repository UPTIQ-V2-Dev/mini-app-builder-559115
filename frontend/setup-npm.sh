#!/bin/bash

# Script to set up the project with npm instead of pnpm
echo "🔧 Setting up project with npm instead of pnpm..."

# Remove pnpm lock file if it exists
if [ -f "pnpm-lock.yaml" ]; then
    echo "📦 Removing pnpm-lock.yaml..."
    rm pnpm-lock.yaml
fi

# Copy npm-compatible package.json
if [ -f "package-npm.json" ]; then
    echo "📝 Using npm-compatible package.json..."
    cp package-npm.json package.json
fi

# Install dependencies with npm
echo "⬇️  Installing dependencies with npm..."
npm install

# Check if installation was successful
if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
    
    # Run TypeScript compilation check
    echo "🔍 Checking TypeScript compilation..."
    npx tsc --noEmit
    
    if [ $? -eq 0 ]; then
        echo "✅ TypeScript check passed!"
        
        # Build the project
        echo "🏗️  Building the project..."
        npm run build
        
        if [ $? -eq 0 ]; then
            echo "🎉 Build completed successfully!"
            echo ""
            echo "🚀 You can now run:"
            echo "   npm run dev    # Start development server"
            echo "   npm run build  # Build for production"
            echo "   npm run preview # Preview production build"
        else
            echo "❌ Build failed. Check the output above for errors."
        fi
    else
        echo "⚠️  TypeScript compilation has issues. Building anyway..."
        npm run build
    fi
else
    echo "❌ Failed to install dependencies. Check your network connection and try again."
fi

echo ""
echo "📋 Available commands:"
echo "   npm run dev      # Start development server"
echo "   npm run build    # Build for production"
echo "   npm run preview  # Preview production build"
echo "   npm run eslint   # Run linting"
echo "   npm run test     # Run tests"