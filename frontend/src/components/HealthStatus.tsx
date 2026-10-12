'use client';

import Chip from '@mui/material/Chip';
import { useEffect } from 'react';

import { useApiStatus } from '@/stores/apiStatus';

const LABELS = { unknown: 'API: checking…', ok: 'API: online', down: 'API: unreachable' } as const;
const COLORS = { unknown: 'default', ok: 'success', down: 'primary' } as const;

export default function HealthStatus() {
  const status = useApiStatus((s) => s.status);
  const check = useApiStatus((s) => s.check);

  useEffect(() => {
    void check();
  }, [check]);

  return <Chip label={LABELS[status]} color={COLORS[status]} />;
}
