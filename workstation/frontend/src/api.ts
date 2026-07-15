import type {
  AuditEntry,
  AuthResponse,
  CaseRecord,
  LogEvent,
  MeshPayload,
  ModelInfo,
  Modality,
  Role,
  User,
  VolumeMetadata,
} from './types';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options?.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options?.headers ?? {}),
    },
  });
  if (!response.ok) {
    let detail = `Request failed with status ${response.status}`;
    try {
      const body = (await response.json()) as { detail?: string | Array<{ msg?: string }> };
      if (typeof body.detail === 'string') detail = body.detail;
      if (Array.isArray(body.detail)) detail = body.detail.map((item) => item.msg || 'Invalid value').join('; ');
    } catch {
      // Keep fallback message.
    }
    if (response.status === 401 && !url.endsWith('/auth/login')) {
      window.dispatchEvent(new CustomEvent('neurovista:unauthorized'));
    }
    throw new Error(detail);
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export const api = {
  login: (email: string, password: string) =>
    request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request<User>('/api/auth/me'),
  logout: () => request<void>('/api/auth/logout', { method: 'POST' }),

  model: () => request<ModelInfo>('/api/model'),
  warmup: () => request<Record<string, unknown>>('/api/model/warmup', { method: 'POST' }),
  cases: (limit = 100) => request<CaseRecord[]>(`/api/cases?limit=${limit}`),
  case: (id: string) => request<CaseRecord>(`/api/cases/${id}`),
  createCase: (form: FormData) => request<CaseRecord>('/api/cases', { method: 'POST', body: form }),
  deleteCase: (id: string) => request<void>(`/api/cases/${id}`, { method: 'DELETE' }),
  reviewCase: (id: string, payload: { status: string; note: string }) =>
    request<CaseRecord>(`/api/cases/${id}/review`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  logs: (limit = 300) => request<LogEvent[]>(`/api/logs?limit=${limit}`),
  audit: (limit = 300) => request<AuditEntry[]>(`/api/admin/audit?limit=${limit}`),
  users: () => request<User[]>('/api/admin/users'),
  createUser: (payload: { email: string; full_name: string; password: string; role: Role }) =>
    request<User>('/api/admin/users', { method: 'POST', body: JSON.stringify(payload) }),
  updateUser: (
    id: string,
    payload: { full_name?: string; password?: string; role?: Role; is_active?: boolean },
  ) => request<User>(`/api/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),

  mesh: (id: string) => request<MeshPayload>(`/api/cases/${id}/mesh`),
  volumeMetadata: (id: string, modality: Modality = 'FLAIR') => request<VolumeMetadata>(`/api/cases/${id}/volume/meta?modality=${modality}`),
  volumeData: async (url: string) => {
    const response = await fetch(url, { credentials: 'include' });
    if (!response.ok) throw new Error(`Could not load volume texture (${response.status}).`);
    return response.arrayBuffer();
  },
  sliceUrl: (id: string, plane: string, index: number, mode: string, modality: Modality = 'FLAIR', opacity = 0.48) =>
    `/api/cases/${id}/slice?plane=${plane}&index=${index}&mode=${mode}&modality=${modality}&opacity=${opacity.toFixed(2)}`,
  artifactUrl: (id: string, artifactId: string) => `/api/cases/${id}/artifacts/${artifactId}`,
};
