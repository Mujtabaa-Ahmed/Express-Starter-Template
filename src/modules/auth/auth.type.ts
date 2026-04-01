export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  createdAt: string;
}

export interface UserStore {
  users: User[];
  refreshTokens: string[];
}

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

export interface RegisterDTO {
  name: string;
  email: string;
  password: string;
  roleId?: number;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}