const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');

// Step 1: Create .env from .env.example if .env doesn't exist
const envPath = path.join(root, '.env');
const envExamplePath = path.join(root, '.env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('Created .env from .env.example');
  } else {
    // Fallback: create a minimal .env
    fs.writeFileSync(envPath, 'DATABASE_URL="file:./db/custom.db"\n');
    console.log('Created .env with defaults');
  }
}

// Step 2: Ensure db/ directory exists
const dbDir = path.join(root, 'db');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
  console.log('Created db/ directory');
}

// Step 3: On Vercel build containers, generate Prisma client without touching SQLite
if (process.env.VERCEL) {
  try {
    execSync('npx prisma generate', { cwd: root, stdio: 'inherit' });
    console.log('Prisma client generated for Vercel');
  } catch (err) {
    console.log('Prisma generate note:', err.message);
  }
} else {
  // Run prisma db push to set up the local SQLite database
  try {
    execSync('npx prisma db push --accept-data-loss 2>&1', {
      cwd: root,
      stdio: 'pipe',
    });
    console.log('Database ready');
  } catch (err) {
    // Prisma output is in stderr for this command — check if it's just a warning
    const output = (err.stdout || '') + (err.stderr || '');
    // db push outputs to stderr even on success in some versions
    if (output.includes('The database is already in sync') || output.includes('Your database is now in sync')) {
      console.log('Database ready');
    } else {
      console.log('Database setup note: ' + output.split('\n').pop().trim());
    }
  }
}

console.log('\nSetup complete! Run npm run dev to start.');
