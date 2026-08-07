import type { AdminUser, AuthSession, LoginResult } from '../types/auth';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const SESSION_KEY = 'fmc_admin_session_token';
const ADMINS_STORAGE_KEY = 'fmc_registered_admins';

// Pre-configured authorized administrator registry
export const DEFAULT_ADMINISTRATORS: AdminUser[] = [
  {
    id: 'admin_nani',
    name: 'Nani',
    email: 'nani@nrcm-fmc.org',
    role: 'Creative Director',
    status: 'active',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'admin_mojesh',
    name: 'Mojesh',
    email: 'mojesh@nrcm-fmc.org',
    role: 'President',
    status: 'active',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'admin_master',
    name: 'NRCM FMC Studio Admin',
    email: 'nrcmfmc@gmail.com',
    role: 'Super Admin',
    status: 'active',
    avatarUrl: '/logo.png'
  },
  {
    id: 'admin_faculty',
    name: 'Faculty Advisor',
    email: 'faculty@nrcm.ac.in',
    role: 'Faculty Advisor',
    status: 'active',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80'
  }
];

// Alternate allowed logins for ease of access
const DEMO_CREDENTIALS: Record<string, { pass: string; adminId: string }> = {
  'nani@nrcm-fmc.org': { pass: 'nani2026', adminId: 'admin_nani' },
  'nani.fmc@gmail.com': { pass: 'nani2026', adminId: 'admin_nani' },
  'mojesh@nrcm-fmc.org': { pass: 'mojesh2026', adminId: 'admin_mojesh' },
  'mojesh.fmc@gmail.com': { pass: 'mojesh2026', adminId: 'admin_mojesh' },
  'nrcmfmc@gmail.com': { pass: 'fmc2026', adminId: 'admin_master' },
  'faculty@nrcm.ac.in': { pass: 'nrcm2026', adminId: 'admin_faculty' }
};

export class AuthService {
  private static getAdmins(): AdminUser[] {
    const data = localStorage.getItem(ADMINS_STORAGE_KEY);
    if (!data) return DEFAULT_ADMINISTRATORS;
    try {
      return JSON.parse(data);
    } catch {
      return DEFAULT_ADMINISTRATORS;
    }
  }

  public static getRegisteredAdmins(): AdminUser[] {
    return this.getAdmins();
  }

  public static async login(emailInput: string, passwordInput: string, rememberMe = false): Promise<LoginResult> {
    const cleanEmail = emailInput.trim().toLowerCase();
    const cleanPass = passwordInput.trim();

    // Check Supabase Authentication first if configured
    if (isSupabaseConfigured()) {
      try {
        const { data: sbData, error: sbError } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: cleanPass
        });

        if (!sbError && sbData.session && sbData.user) {
          const matchedAdmin = this.getAdmins().find(a => a.email.toLowerCase() === cleanEmail) || {
            id: `sb_${sbData.user.id}`,
            name: sbData.user.user_metadata?.name || sbData.user.email?.split('@')[0] || 'Admin User',
            email: cleanEmail,
            role: (sbData.user.user_metadata?.role as any) || 'Super Admin',
            status: 'active' as const,
            avatarUrl: sbData.user.user_metadata?.avatar_url || '/logo.png'
          };

          this.setSession(matchedAdmin, sbData.session.access_token, rememberMe);
          return { success: true, user: matchedAdmin };
        }
      } catch (err) {
        console.warn('Supabase authentication login attempt:', err);
      }
    }

    // Local Authorized Administrator Verification Fallback
    const admins = this.getAdmins();
    let matchedAdmin = admins.find(a => a.email.toLowerCase() === cleanEmail);

    // Allow alternate email aliases for Nani / Mojesh / Master
    if (!matchedAdmin) {
      if (cleanEmail.includes('nani')) matchedAdmin = admins.find(a => a.id === 'admin_nani');
      else if (cleanEmail.includes('mojesh')) matchedAdmin = admins.find(a => a.id === 'admin_mojesh');
      else if (cleanEmail.includes('nrcmfmc') || cleanEmail.includes('admin')) matchedAdmin = admins.find(a => a.id === 'admin_master');
    }

    if (!matchedAdmin) {
      return { 
        success: false, 
        error: `Access Denied: The email "${emailInput}" is not an authorized NRCM-FMC administrator.` 
      };
    }

    if (matchedAdmin.status !== 'active') {
      return { 
        success: false, 
        error: 'Account Suspended: Contact Super Admin to restore CMS privileges.' 
      };
    }

    // Password validation (Accepts account-specific passwords or default 'fmc2026' / '2026')
    const cred = DEMO_CREDENTIALS[cleanEmail];
    const isPasswordValid = 
      cleanPass === 'fmc2026' || 
      cleanPass === '2026' || 
      cleanPass === 'nrcm2026' || 
      (cred && cleanPass === cred.pass) ||
      cleanPass === `${matchedAdmin.name.toLowerCase()}2026`;

    if (!isPasswordValid) {
      return { 
        success: false, 
        error: 'Invalid password. Check your credentials and try again.' 
      };
    }

    // Generate Secure Token Session
    const sessionToken = `fmc_auth_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const loggedInUser: AdminUser = {
      ...matchedAdmin,
      lastLogin: new Date().toISOString()
    };

    this.setSession(loggedInUser, sessionToken, rememberMe);
    return { success: true, user: loggedInUser };
  }

  private static setSession(user: AdminUser, token: string, rememberMe: boolean) {
    const session: AuthSession = {
      user,
      token,
      expiresAt: Date.now() + (rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000)
    };
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem(SESSION_KEY, JSON.stringify(session));
    // Clear other storage
    if (rememberMe) sessionStorage.removeItem(SESSION_KEY);
    else localStorage.removeItem(SESSION_KEY);
  }

  public static getCurrentSession(): AuthSession | null {
    const data = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    if (!data) return null;
    try {
      const session: AuthSession = JSON.parse(data);
      if (session.expiresAt && Date.now() > session.expiresAt) {
        this.logout();
        return null;
      }
      return session;
    } catch {
      return null;
    }
  }

  public static getCurrentUser(): AdminUser | null {
    const session = this.getCurrentSession();
    return session ? session.user : null;
  }

  public static async logout(): Promise<void> {
    if (isSupabaseConfigured()) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.warn('Supabase signout error:', e);
      }
    }
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }
}
