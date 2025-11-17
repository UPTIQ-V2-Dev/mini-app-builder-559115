#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up backend application...');

// Function to run commands with proper error handling
function runCommand(command, description) {
    console.log(`\n📦 ${description}...`);
    try {
        execSync(command, { stdio: 'inherit', cwd: __dirname });
        console.log(`✅ ${description} completed`);
    } catch (error) {
        console.error(`❌ Error during ${description}:`);
        console.error(error.message);
        process.exit(1);
    }
}

// Check if package.json exists
if (!fs.existsSync(path.join(__dirname, 'package.json'))) {
    console.error('❌ package.json not found');
    process.exit(1);
}

try {
    // Install dependencies
    runCommand('npm install', 'Installing dependencies');
    
    // Generate Prisma client
    runCommand('npm run db:generate', 'Generating Prisma client');
    
    // Run typecheck
    runCommand('npm run typecheck', 'Running TypeScript type checking');
    
    console.log('\n🎉 Backend setup completed successfully!');
    console.log('\nNext steps:');
    console.log('1. Make sure your PostgreSQL database is running');
    console.log('2. Set up your .env file with DATABASE_URL');
    console.log('3. Run: npm run dev');
    console.log('\nAvailable commands:');
    console.log('- npm run dev        - Start development server');
    console.log('- npm run build      - Build for production'); 
    console.log('- npm run test       - Run tests');
    console.log('- npm run typecheck  - Check TypeScript types');
    
} catch (error) {
    console.error('\n❌ Setup failed:', error.message);
    process.exit(1);
}