export type User = {
  id: string;
  name: string;
  email: string;
};

export type StoredUser = User & {
  password: string;
};

export type AuthTokens = {
  accessToken: string;
  accessTokenExpiresAt: number;
  refreshToken: string;
  refreshTokenExpiresAt: number;
};

export type AuthSession = {
  user: User;
  tokens: AuthTokens;
};

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

export type AuthContextValue = {
  status: AuthStatus;
  isAuthenticated: boolean;
  user: User | null;
  login: (params: {email: string; password: string}) => Promise<void>;
  signup: (params: {name: string; email: string; password: string}) => Promise<void>;
  logout: () => Promise<void>;
};

export type AuthErrorCode =
  | 'VALIDATION'
  | 'INVALID_CREDENTIALS'
  | 'EMAIL_IN_USE'
  | 'SESSION_EXPIRED'
  | 'UNKNOWN';

export class AuthError extends Error {
  code: AuthErrorCode;

  constructor(code: AuthErrorCode, message: string) {
    super(message);
    this.code = code;
  }
}
