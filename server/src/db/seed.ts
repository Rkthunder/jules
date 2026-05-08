import { pgPool } from './db';
import { users, stores, items, roleEnum } from './db/schema';
import bcrypt from 'bcrypt';
import { drizzle } from 'drizzle-orm/node-postgres';

const db = drizzle(pgPool);

async function seed() {
  console.log('Seeding database...');

  // Create Admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const [admin] = await (db as any).insert(users).values({
    name: 'Admin User',
    email: 'admin@example.com',
    password: hashedPassword,
    role: 'admin'
  }).returning();

  console.log('Admin created:', admin.email);

  // Add more seeding logic here later
  console.log('Seed complete.');
  process.exit(0);
}

seed().catch(console.error);
