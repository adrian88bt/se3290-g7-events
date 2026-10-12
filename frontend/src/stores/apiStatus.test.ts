import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useApiStatus } from './apiStatus';

describe('useApiStatus', () => {
  beforeEach(() => useApiStatus.setState({ status: 'unknown' }));
  afterEach(() => vi.unstubAllGlobals());

  it('is ok when the health endpoint responds', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }));
    await useApiStatus.getState().check();
    expect(useApiStatus.getState().status).toBe('ok');
  });

  it('is down when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    await useApiStatus.getState().check();
    expect(useApiStatus.getState().status).toBe('down');
  });
});
