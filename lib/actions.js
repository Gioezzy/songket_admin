'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { sql } from './db';
import { verifyPassword, createToken, getSessionUser } from './auth';

export async function loginAction(prevState, formData) {
  const username = formData.get('username')?.trim();
  const password = formData.get('password');

  if (!username || !password) {
    return { error: 'Username dan password wajib diisi' };
  }

  try {
    const users = await sql`SELECT * FROM users WHERE username = ${username} LIMIT 1`;
    if (users.length === 0) {
      return { error: 'Username atau password salah' };
    }

    const user = users[0];
    if (user.role !== 'admin') {
      return { error: 'Akses ditolak: Anda bukan admin' };
    }

    const isMatch = verifyPassword(password, user.hashed_password);
    if (!isMatch) {
      return { error: 'Username atau password salah' };
    }

    const token = createToken({ id: user.id, username: user.username, role: user.role });
    cookies().set('admin_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });
  } catch (e) {
    console.error('Error during login:', e);
    return { error: 'Terjadi kesalahan sistem' };
  }

  redirect('/dashboard');
}

export async function logoutAction() {
  cookies().set('admin_session', '', { maxAge: 0, path: '/' });
  redirect('/login');
}

export async function deleteUserAction(userId) {
  const admin = await getSessionUser();
  if (!admin) throw new Error('Unauthorized');

  if (userId === admin.id) {
    return { error: 'Tidak dapat menghapus akun admin Anda sendiri' };
  }

  try {
    await sql`DELETE FROM users WHERE id = ${userId}`;
    revalidatePath('/dashboard/users');
    return { success: true };
  } catch (e) {
    console.error('Error deleting user:', e);
    return { error: 'Gagal menghapus pengguna' };
  }
}

export async function createCategoryAction(name, description, previewImage) {
  const admin = await getSessionUser();
  if (!admin) throw new Error('Unauthorized');

  const nameTrimmed = name?.trim();
  const descTrimmed = description?.trim();
  const imgTrimmed = previewImage?.trim();

  if (!nameTrimmed || !descTrimmed || !imgTrimmed) {
    return { error: 'Semua kolom wajib diisi' };
  }

  const categoryId = nameTrimmed.toLowerCase().replace(/\s+/g, '-');

  try {
    const duplicate = await sql`SELECT id FROM categories WHERE id = ${categoryId}`;
    if (duplicate.length > 0) {
      return { error: 'Kategori dengan nama ini sudah ada' };
    }

    await sql`
      INSERT INTO categories (id, name, description, preview_image, created_at, updated_at)
      VALUES (${categoryId}, ${nameTrimmed}, ${descTrimmed}, ${imgTrimmed}, NOW(), NOW())
    `;
    revalidatePath('/dashboard/categories');
    return { success: true };
  } catch (e) {
    console.error('Error creating category:', e);
    return { error: 'Gagal membuat kategori' };
  }
}
