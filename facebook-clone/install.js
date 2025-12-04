#!/usr/bin/env node

/**
 * Installation Script for SocialHub Facebook Clone
 * 
 * This script automates the setup process for SocialHub
 * Run with: node install.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n🚀 SocialHub Installation Script\n');
console.log('========================================\n');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

// Check Node.js version
log('📋 Checking Node.js version...', 'blue');
const nodeVersion = process.versions.node;
const majorVersion = parseInt(nodeVersion.split('.')[0]);
if (majorVersion < 18) {
  log(`❌ Node.js 18+ required. Your version: ${nodeVersion}`, 'yellow');
  process.exit(1);
}
log(`✅ Node.js ${nodeVersion} detected\n`, 'green');

// Create .env files
log('⚙️  Setting up environment files...', 'blue');

const serverEnv = `PORT=3001
JWT_SECRET=facebook_clone_secret_key_change_in_production_${Date.now()}
NODE_ENV=development
`;

const clientEnv = `NEXT_PUBLIC_API_URL=http://localhost:3001/api
`;

// Server .env
const serverPath = path.join(__dirname, 'server', '.env');
if (!fs.existsSync(serverPath)) {
  fs.writeFileSync(serverPath, serverEnv);
  log('✅ Created server/.env', 'green');
} else {
  log('⏭️  server/.env already exists', 'yellow');
}

// Client .env.local
const clientPath = path.join(__dirname, 'client', '.env.local');
if (!fs.existsSync(clientPath)) {
  fs.writeFileSync(clientPath, clientEnv);
  log('✅ Created client/.env.local\n', 'green');
} else {
  log('⏭️  client/.env.local already exists\n', 'yellow');
}

// Installation summary
log('📦 Installation Complete!', 'green');
log('========================================\n', 'green');

log('Next steps:\n', 'bright');
log('1. Install root dependencies:');
log('   npm install\n', 'yellow');

log('2. Install client dependencies:');
log('   cd client && npm install && cd ..\n', 'yellow');

log('3. Install server dependencies:');
log('   cd server && npm install && cd ..\n', 'yellow');

log('4. Start development:');
log('   npm run dev\n', 'yellow');

log('5. Open your browser:');
log('   http://localhost:3000\n', 'yellow');

log('📚 Documentation:');
log('   - README.md - Full documentation');
log('   - SETUP.md - Detailed setup guide');
log('   - QUICK_REFERENCE.md - Quick lookup');
log('   - TESTING.md - Testing guide\n', 'blue');

log('========================================', 'green');
log('✨ Happy coding! Your SocialHub awaits! ✨\n', 'green');
