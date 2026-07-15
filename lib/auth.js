import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { sql } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey_change_in_production';

export function verifyPassword(plain, hashed) {
  if (hashed === 'EXTERNAL_SUPABASE_AUTH') {
    return false;
  }
  try {
    return bcrypt.compareSync(plain, hashed);
  } catch (e) {
    return false;
  }
}

export function createToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return null;
  }
}

export async function getSessionUser() {
  const cookieStore = cookies();
  const token = cookieStore.get('admin_session')?.value;
  if (!token) return null;
  
  const payload = verifyToken(token);
  if (!payload || !payload.id) return null;
  
  try {
    const users = await sql`SELECT * FROM users WHERE id = ${payload.id} LIMIT 1`;
    if (users.length === 0) return null;
    
    const user = users[0];
    if (user.role !== 'admin') return null;
    
    return user;
  } catch (e) {
    return null;
  }
}
