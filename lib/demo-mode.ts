/**
 * Demo Mode for Frontend-Only Presentation
 * Allows bypassing Firebase authentication for UI demonstration
 */

// Mock user data structure matching Firebase User
export interface MockUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

// Create mock user objects
export function createMockUser(role: 'doctor' | 'patient', email?: string): MockUser {
  const baseEmail = email || (role === 'doctor' ? 'demo.doctor@example.com' : 'demo.patient@example.com');
  const displayName = role === 'doctor' ? 'Dr. Demo User' : 'Demo Patient';
  
  return {
    uid: `demo_${role}_${Date.now()}`,
    email: baseEmail,
    displayName: displayName,
    photoURL: null,
  };
}

// Store mock user in sessionStorage
export function setDemoUser(user: MockUser, role: 'doctor' | 'patient') {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem('demo_user', JSON.stringify(user));
    sessionStorage.setItem('demo_role', role);
    sessionStorage.setItem('demo_mode', 'true');
  }
}

// Get demo user from sessionStorage
export function getDemoUser(): { user: MockUser; role: 'doctor' | 'patient' } | null {
  if (typeof window !== 'undefined') {
    const userStr = sessionStorage.getItem('demo_user');
    const role = sessionStorage.getItem('demo_role') as 'doctor' | 'patient' | null;
    
    if (userStr && role) {
      return {
        user: JSON.parse(userStr),
        role: role,
      };
    }
  }
  return null;
}

// Check if demo mode is active
export function isDemoMode(): boolean {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem('demo_mode') === 'true';
  }
  return false;
}

// Clear demo mode
export function clearDemoMode() {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('demo_user');
    sessionStorage.removeItem('demo_role');
    sessionStorage.removeItem('demo_mode');
  }
}

// Convert mock user to Firebase-like user object for compatibility
export function mockUserToFirebaseUser(mockUser: MockUser): any {
  return {
    uid: mockUser.uid,
    email: mockUser.email,
    displayName: mockUser.displayName,
    photoURL: mockUser.photoURL,
    emailVerified: true,
    isAnonymous: false,
    metadata: {
      creationTime: new Date().toISOString(),
      lastSignInTime: new Date().toISOString(),
    },
    providerData: [{
      uid: mockUser.uid,
      email: mockUser.email,
      displayName: mockUser.displayName,
      photoURL: mockUser.photoURL,
      providerId: 'demo',
    }],
    refreshToken: 'demo_token',
    tenantId: null,
    delete: async () => {},
    getIdToken: async () => 'demo_id_token',
    getIdTokenResult: async () => ({
      token: 'demo_id_token',
      expirationTime: new Date(Date.now() + 3600000).toISOString(),
      issuedAtTime: new Date().toISOString(),
      signInProvider: 'demo',
      signInSecondFactor: null,
      authTime: new Date().toISOString(),
      claims: {},
    }),
    reload: async () => {},
    toJSON: () => mockUser,
  };
}

