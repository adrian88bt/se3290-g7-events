import { render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { useApiStatus } from '@/stores/apiStatus';

import HealthStatus from './HealthStatus';

afterEach(() => vi.unstubAllGlobals());

it('shows the API as online after a successful health check', async () => {
  useApiStatus.setState({ status: 'unknown' });
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }));

  render(<HealthStatus />);

  expect(await screen.findByText('API: online')).toBeDefined();
});
