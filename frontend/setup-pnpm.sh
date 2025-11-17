#!/bin/bash

# Script to set up pnpm in the current environment
echo "Setting up pnpm..."

# Check if corepack is available
if command -v corepack &> /dev/null; then
    echo "Enabling corepack..."
    corepack enable
else
    echo "Corepack not available, installing pnpm via npm..."
    npm install -g pnpm
fi

# Verify pnpm installation
if command -v pnpm &> /dev/null; then
    echo "pnpm is now available"
    pnpm --version
    
    echo "Installing dependencies..."
    pnpm install
    
    echo "Running build..."
    pnpm run build
else
    echo "Failed to install pnpm, falling back to npm..."
    npm install
    npm run build
fi