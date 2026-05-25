'use server';

import crypto from 'crypto';
import { cookies } from 'next/headers';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';

// ----------------------------------------------------
// NATIVE CRYPTO PASSWORD HASHING UTILITY
// ----------------------------------------------------

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

export async function verifyPassword(password: string, storedValue: string): Promise<boolean> {
  try {
    const [salt, originalHash] = storedValue.split(':');
    if (!salt || !originalHash) return false;
    const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
    return hash === originalHash;
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
}

// ----------------------------------------------------
// SECURE SESSION ENCRYPTION (AES-256-CBC)
// ----------------------------------------------------

const ALGORITHM = 'aes-256-cbc';
const SECRET_KEY = crypto.scryptSync(
  process.env.SESSION_SECRET || 'esp-nexus-elite-secret-keys-default-32-chars',
  'esp-salt',
  32
);
const IV_LENGTH = 16;

function encryptSession(payload: string): string {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, SECRET_KEY, iv);
  const encrypted = Buffer.concat([cipher.update(payload, 'utf8'), cipher.final()]);
  return `${iv.toString('hex')}:${encrypted.toString('hex')}`;
}

function decryptSession(token: string): string {
  try {
    const parts = token.split(':');
    if (parts.length !== 2) return '';
    const iv = Buffer.from(parts[0], 'hex');
    const encryptedText = Buffer.from(parts[1], 'hex');
    const decipher = crypto.createDecipheriv(ALGORITHM, SECRET_KEY, iv);
    const decrypted = Buffer.concat([decipher.update(encryptedText), decipher.final()]);
    return decrypted.toString('utf8');
  } catch (error) {
    console.error('Failed to decrypt session:', error);
    return '';
  }
}

// ----------------------------------------------------
// SESSION SERVER ACTIONS
// ----------------------------------------------------

export interface UserSessionPayload {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
}

export async function getCurrentUser(): Promise<UserSessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('user_session');
    
    if (!sessionCookie || !sessionCookie.value) {
      return null;
    }
    
    const decrypted = decryptSession(sessionCookie.value);
    if (!decrypted) return null;
    
    return JSON.parse(decrypted) as UserSessionPayload;
  } catch (error) {
    console.error('Failed to get current user:', error);
    return null;
  }
}

export async function signupUser(data: {
  username: string;
  email: string;
  passwordHash: string;
  registerAsAdmin?: boolean;
}) {
  try {
    await connectToDatabase();
    
    const { username, email, passwordHash, registerAsAdmin } = data;
    
    // Normalize and validate inputs
    const normalizedUsername = username.trim().toLowerCase();
    const normalizedEmail = email.trim().toLowerCase();
    
    if (!normalizedUsername || !normalizedEmail || !passwordHash) {
      return { success: false, error: 'All fields are required.' };
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ username: normalizedUsername }, { email: normalizedEmail }]
    });
    
    if (existingUser) {
      if (existingUser.username === normalizedUsername) {
        return { success: false, error: 'Username is already taken.' };
      }
      return { success: false, error: 'Email is already registered.' };
    }
    
    // Hash password
    const hashed = await hashPassword(passwordHash);
    
    // Set role. Support registering as admin for quick testing.
    const role = registerAsAdmin ? 'admin' : 'user';
    
    // Create new user in the database
    const newUser = await User.create({
      username: normalizedUsername,
      email: normalizedEmail,
      passwordHash: hashed,
      role
    });
    
    // Create session cookie
    const sessionPayload: UserSessionPayload = {
      id: newUser._id.toString(),
      username: newUser.username,
      email: newUser.email,
      role: newUser.role
    };
    
    const encrypted = encryptSession(JSON.stringify(sessionPayload));
    
    const cookieStore = await cookies();
    cookieStore.set('user_session', encrypted, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });
    
    return { success: true, user: sessionPayload };
  } catch (error: any) {
    console.error('Signup user failed:', error);
    return { success: false, error: error.message || 'Signup failed' };
  }
}

export async function loginUser(data: {
  identifier: string; // email or username
  passwordHash: string; // plain text password to verify
}) {
  try {
    await connectToDatabase();
    
    const { identifier, passwordHash } = data;
    
    if (!identifier || !passwordHash) {
      return { success: false, error: 'Username/Email and Password are required.' };
    }
    
    const normalizedIdentifier = identifier.trim().toLowerCase();
    
    // Find user by username or email
    const user = await User.findOne({
      $or: [{ username: normalizedIdentifier }, { email: normalizedIdentifier }]
    });
    
    if (!user) {
      return { success: false, error: 'Invalid login credentials.' };
    }
    
    // Verify password
    const isPasswordValid = await verifyPassword(passwordHash, user.passwordHash);
    if (!isPasswordValid) {
      return { success: false, error: 'Invalid login credentials.' };
    }
    
    // Create session cookie
    const sessionPayload: UserSessionPayload = {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      role: user.role
    };
    
    const encrypted = encryptSession(JSON.stringify(sessionPayload));
    
    const cookieStore = await cookies();
    cookieStore.set('user_session', encrypted, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });
    
    return { success: true, user: sessionPayload };
  } catch (error: any) {
    console.error('Login user failed:', error);
    return { success: false, error: error.message || 'Login failed' };
  }
}

export async function logoutUser() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete('user_session');
    return { success: true };
  } catch (error: any) {
    console.error('Logout failed:', error);
    return { success: false, error: 'Logout failed' };
  }
}
