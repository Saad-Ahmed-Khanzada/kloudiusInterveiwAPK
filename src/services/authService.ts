import {AuthError, type AuthSession, type StoredUser, type User} from '../types/auth';
import {randomToken, minutesFromNow, daysFromNow} from '../utils/token';
import {isValidEmail, isValidPassword, normalizeEmail} from '../utils/validation';
import {getJson, setJson} from './storage';

const STORAGE_KEYS = {
  users: '@kloudius_auth/users_v1',
  session: '@kloudius_auth/session_v1',
};

function createUserId() {
  return randomToken('usr');
}

function toPublicUser(stored: StoredUser): User {
  return {id: stored.id, name: stored.name, email: stored.email};
}

function createTokens() {
  return {
    accessToken: randomToken('atk'),
    accessTokenExpiresAt: minutesFromNow(15),
    refreshToken: randomToken('rtk'),
    refreshTokenExpiresAt: daysFromNow(7),
  };
}

export async function getSession(): Promise<AuthSession | null> {
  return getJson<AuthSession>(STORAGE_KEYS.session);
}

export async function saveSession(session: AuthSession | null): Promise<void> {
  await setJson(STORAGE_KEYS.session, session);
}

export async function clearSession(): Promise<void> {
  await setJson(STORAGE_KEYS.session, null);
}

async function getUsers(): Promise<StoredUser[]> {
  return (await getJson<StoredUser[]>(STORAGE_KEYS.users)) ?? [];
}

async function saveUsers(users: StoredUser[]): Promise<void> {
  await setJson(STORAGE_KEYS.users, users);
}

export async function signup(params: {name: string; email: string; password: string}): Promise<User> {
  const name = params.name.trim();
  const email = normalizeEmail(params.email);
  const password = params.password;

  if (!name || !email || !password) {
    throw new AuthError('VALIDATION', 'All fields are required.');
  }
  if (!isValidEmail(email)) {
    throw new AuthError('VALIDATION', 'Please enter a valid email address.');
  }
  if (!isValidPassword(password)) {
    throw new AuthError('VALIDATION', 'Password must be at least 6 characters.');
  }

  const users = await getUsers();
  const existing = users.find(u => u.email === email);
  if (existing) {
    throw new AuthError('EMAIL_IN_USE', 'That email is already registered.');
  }

  const storedUser: StoredUser = {
    id: createUserId(),
    name,
    email,
    password,
  };

  const nextUsers = [storedUser, ...users];
  await saveUsers(nextUsers);

  return toPublicUser(storedUser);
}

export async function login(params: {email: string; password: string}): Promise<AuthSession> {
  const email = normalizeEmail(params.email);
  const password = params.password;

  if (!isValidEmail(email) || !password) {
    throw new AuthError('VALIDATION', 'Please enter a valid email and password.');
  }

  const users = await getUsers();
  const stored = users.find(u => u.email === email);
  if (!stored || stored.password !== password) {
    throw new AuthError('INVALID_CREDENTIALS', 'Incorrect email or password.');
  }

  const session: AuthSession = {
    user: toPublicUser(stored),
    tokens: createTokens(),
  };

  await saveSession(session);
  return session;
}

export async function refreshSessionIfNeeded(session: AuthSession): Promise<AuthSession> {
  const now = Date.now();
  const accessExpired = session.tokens.accessTokenExpiresAt <= now;
  if (!accessExpired) {
    return session;
  }

  const refreshExpired = session.tokens.refreshTokenExpiresAt <= now;
  if (refreshExpired) {
    throw new AuthError('SESSION_EXPIRED', 'Your session has expired. Please log in again.');
  }

  const nextSession: AuthSession = {
    ...session,
    tokens: {
      ...session.tokens,
      accessToken: randomToken('atk'),
      accessTokenExpiresAt: minutesFromNow(15),
    },
  };

  await saveSession(nextSession);
  return nextSession;
}

export const authStorageKeys = STORAGE_KEYS;
