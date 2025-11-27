/**
 * Mock API utility for frontend-only demo
 * Replaces all backend API calls with mock data
 */

// Mock data storage
const mockData = {
  tokens: new Map<string, string>(),
  invitations: new Map<string, any>(),
  consultations: [] as any[],
  summaries: [] as any[],
};

// Generate a mock JWT-like token
function generateMockToken(roomName: string, participantName: string): string {
  return `mock_token_${roomName}_${participantName}_${Date.now()}`;
}

// Mock API responses
export const mockAPI = {
  // POST /api/token
  async getToken(roomName: string, participantName: string): Promise<{ token: string }> {
    const token = generateMockToken(roomName, participantName);
    mockData.tokens.set(`${roomName}_${participantName}`, token);
    return { token };
  },

  // POST /api/invite/validate
  async validateInvite(token: string, deviceFingerprint?: any, userEmail?: string): Promise<{ success: boolean; liveKitToken?: string; roomName?: string; error?: string; requiresRegistration?: boolean; registeredEmail?: string }> {
    // Mock validation - accept any token that looks valid
    if (token && token.length > 10) {
      const roomName = `room_${token.substring(0, 8)}`;
      const mockToken = generateMockToken(roomName, 'patient');
      return {
        success: true,
        liveKitToken: mockToken,
        roomName,
      };
    }
    return { success: false, error: 'Invalid token' };
  },

  // POST /api/invite/create
  async createInvite(data: { roomName: string; email: string; country?: string; browser?: string }): Promise<{ token: string; inviteUrl: string }> {
    const token = `invite_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    mockData.invitations.set(token, { ...data, token, createdAt: new Date() });
    return {
      token,
      inviteUrl: `${typeof window !== 'undefined' ? window.location.origin : ''}/invite/${token}`,
    };
  },

  // POST /api/track-consultation
  async trackConsultation(data: { roomName: string; action: string; patientName?: string; userId?: string }): Promise<{ success: boolean }> {
    mockData.consultations.push({
      ...data,
      timestamp: new Date().toISOString(),
    });
    return { success: true };
  },

  // POST /api/link-patient-consultations
  async linkPatientConsultations(data: { patientEmail: string; userId: string }): Promise<{ success: boolean }> {
    return { success: true };
  },

  // POST /api/doctor-access
  async checkDoctorAccess(roomName: string): Promise<{ hasAccess: boolean }> {
    return { hasAccess: true };
  },

  // POST /api/password-reset
  async passwordReset(data: { email: string }): Promise<{ success: boolean; message: string }> {
    return { success: true, message: 'Password reset email sent (mock)' };
  },

  // GET /api/env-check
  async envCheck(): Promise<{ status: string; services: any }> {
    return {
      status: 'ok',
      services: {
        firebase: 'configured',
        livekit: 'configured',
        openai: 'configured',
      },
    };
  },

  // POST /api/test-webhook, /api/manual-webhook, etc.
  async testWebhook(data?: any): Promise<{ success: boolean; message: string }> {
    return { success: true, message: 'Webhook test successful (mock)' };
  },

  // POST /api/test-livekit-webhook
  async testLivekitWebhook(data?: any): Promise<{ success: boolean; message: string }> {
    return { success: true, message: 'LiveKit webhook test successful (mock)' };
  },

  // POST /api/user/register
  async registerUser(data: { email: string; name: string; phone?: string; consentGiven: boolean; deviceFingerprint?: any; geolocation?: any }): Promise<{ success: boolean; userId?: string; error?: string }> {
    return { success: true, userId: `user_${Date.now()}` };
  },
};

/**
 * Replace fetch('/api/...') calls with mock API
 * Usage: Instead of fetch('/api/token', ...), use mockFetch('/api/token', ...)
 */
export async function mockFetch(url: string, options?: RequestInit): Promise<Response> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));

  const path = url.replace(/^.*\/api\//, '/api/');
  const method = options?.method || 'GET';
  const body = options?.body ? JSON.parse(options.body as string) : {};

  let responseData: any;
  let status = 200;

  try {
    if (path === '/api/token' && method === 'POST') {
      responseData = await mockAPI.getToken(body.roomName, body.participantName);
    } else     if (path.startsWith('/api/invite/validate') && method === 'POST') {
      const token = body.token || url.split('/').pop();
      responseData = await mockAPI.validateInvite(token, body.deviceFingerprint, body.userEmail);
    } else if (path.startsWith('/api/invite/create') && method === 'POST') {
      responseData = await mockAPI.createInvite(body);
    } else if (path === '/api/track-consultation' && method === 'POST') {
      responseData = await mockAPI.trackConsultation(body);
    } else if (path === '/api/link-patient-consultations' && method === 'POST') {
      responseData = await mockAPI.linkPatientConsultations(body);
    } else if (path === '/api/doctor-access' && method === 'POST') {
      responseData = await mockAPI.checkDoctorAccess(body.roomName);
    } else if (path === '/api/password-reset' && method === 'POST') {
      responseData = await mockAPI.passwordReset(body);
    } else if (path === '/api/env-check' && method === 'GET') {
      responseData = await mockAPI.envCheck();
    } else if (path === '/api/test-webhook' || path === '/api/manual-webhook') {
      responseData = await mockAPI.testWebhook(body);
    } else if (path === '/api/test-livekit-webhook' && method === 'POST') {
      responseData = await mockAPI.testLivekitWebhook(body);
    } else if (path === '/api/user/register' && method === 'POST') {
      responseData = await mockAPI.registerUser(body);
    } else {
      // Default mock response for unknown endpoints
      responseData = { success: true, message: 'Mock response' };
    }
  } catch (error) {
    status = 500;
    responseData = { error: 'Mock API error', message: error instanceof Error ? error.message : 'Unknown error' };
  }

  return new Response(JSON.stringify(responseData), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

