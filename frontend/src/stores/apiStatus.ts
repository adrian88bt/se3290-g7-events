import { create } from 'zustand';

export type ApiStatus = 'unknown' | 'ok' | 'down';

type ApiStatusState = {
  status: ApiStatus;
  check: () => Promise<void>;
};

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

export const useApiStatus = create<ApiStatusState>((set) => ({
  status: 'unknown',
  check: async () => {
    try {
      const res = await fetch(`${API_URL}/api/v1/health/`);
      set({ status: res.ok ? 'ok' : 'down' });
    } catch {
      set({ status: 'down' });
    }
  },
}));
