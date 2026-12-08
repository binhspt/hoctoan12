import { db } from './index.ts';
import { users } from './schema.ts';
import { eq } from 'drizzle-orm';

// Danh sách email mặc định có quyền Quản trị viên
const ADMIN_EMAILS = [
  'vanbinh198@gmail.com',
  'admin@math10.edu.vn',
  'admin@math12.edu.vn',
];

export async function getOrCreateUser(uid: string, email: string, displayName?: string, photoURL?: string) {
  try {
    const isDefaultAdmin = ADMIN_EMAILS.includes(email.toLowerCase()) || email.toLowerCase().includes('admin');
    const assignedRole = isDefaultAdmin ? 'admin' : 'student';

    const result = await db
      .insert(users)
      .values({
        uid,
        email,
        displayName: displayName || null,
        photoURL: photoURL || null,
        role: assignedRole,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email,
          ...(displayName ? { displayName } : {}),
          ...(photoURL ? { photoURL } : {}),
          ...(isDefaultAdmin ? { role: 'admin' } : {}),
        },
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Database query failed in getOrCreateUser:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function getUserByUid(uid: string) {
  try {
    const result = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error('Database query failed in getUserByUid:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function updateUserRole(uid: string, role: 'admin' | 'student') {
  try {
    const result = await db
      .update(users)
      .set({ role })
      .where(eq(users.uid, uid))
      .returning();
    return result[0];
  } catch (error) {
    console.error('Database query failed in updateUserRole:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}
