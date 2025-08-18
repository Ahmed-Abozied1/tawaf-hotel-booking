#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Tawaf Backend Server...\n');

// Check if MongoDB is required
console.log('📋 Pre-flight checks:');
console.log('   ✓ Node.js version:', process.version);
console.log('   ✓ Working directory:', __dirname);
console.log('   ✓ Environment:', process.env.NODE_ENV || 'development');

// Start the server
const serverPath = path.join(__dirname, 'server.js');
const server = spawn('node', [serverPath], {
  stdio: 'inherit',
  cwd: __dirname
});

server.on('error', (err) => {
  console.error('❌ Failed to start server:', err);
  process.exit(1);
});

server.on('close', (code) => {
  console.log(`\n📊 Server process exited with code ${code}`);
  if (code !== 0) {
    console.log('❌ Server stopped unexpectedly');
  } else {
    console.log('✅ Server stopped gracefully');
  }
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Received SIGINT, shutting down gracefully...');
  server.kill('SIGINT');
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Received SIGTERM, shutting down gracefully...');
  server.kill('SIGTERM');
});