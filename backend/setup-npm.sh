#!/bin/bash

echo "Setting up project with npm..."

# Install dependencies
echo "Installing dependencies..."
npm install

# Generate Prisma client
echo "Generating Prisma client..."
npx prisma generate

# Run typecheck
echo "Running typecheck..."
npx tsc --noEmit

echo "Setup complete with npm!"
echo "You can now run the development server with: npm run dev"