import bcrypt from 'bcryptjs';

// Utility to generate password hash
async function hashPassword(password: string) {
  const hash = await bcrypt.hash(password, 10);
  console.log(`Password: ${password}`);
  console.log(`Hash: ${hash}`);
  return hash;
}

// Generate hash for admin123
hashPassword('admin123').then(() => process.exit(0));
