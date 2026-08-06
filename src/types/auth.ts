export type AdminRole = 'Super Admin' | 'President' | 'Creative Director' | 'Faculty Advisor' | 'Moderator';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: 'active' | 'suspended';
  avatarUrl?: string;
  lastLogin?: string;
}

export interface AuthSession {
  user: AdminUser;
  token: string;
  expiresAt: number;
}

export interface LoginResult {
  success: boolean;
  user?: AdminUser;
  error?: string;
}
