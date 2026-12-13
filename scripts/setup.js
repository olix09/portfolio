const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');

// Step 1: Create .env from .env.example if neither .env nor .env.local exists locally
const envPath = path.join(root, '.env');
const envLocalPath = path.join(root, '.env.local');
const envExamplePath = path.join(root, '.env.example');

if (!process.env.VERCEL && !fs.existsSync(envPath) && !fs.existsSync(envLocalPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('Created .env from .env.example');
  }
}

// Step 2: Always generate Prisma Client
try {
  execSync('npx prisma generate', { cwd: root, stdio: 'pipe' });
  console.log('Prisma client generated');
} catch (err) {
  console.log('Prisma generate note:', err.message);
}

// Step 3: Push schema locally only if a real postgres DATABASE_URL is configured (skip on Vercel build)
if (!process.env.VERCEL && process.env.DATABASE_URL && process.env.DATABASE_URL.startsWith('postgres')) {
  try {
    execSync('npx prisma db push --accept-data-loss 2>&1', {
      cwd: root,
      stdio: 'pipe',
    });
    console.log('Database schema synced');
  } catch (err) {
    const output = (err.stdout || '') + (err.stderr || '');
    if (output.includes('The database is already in sync') || output.includes('Your database is now in sync')) {
      console.log('Database schema synced');
    } else {
      console.log('Database setup note:', output.split('\n').pop().trim());
    }
  }
}

console.log('\nSetup complete!');
