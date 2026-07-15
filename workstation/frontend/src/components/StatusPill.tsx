import type { CaseStatus } from '../types';

export function StatusPill({ status }: { status: CaseStatus | string }) {
  return <span className={`status-pill status-${status}`}>{status.replaceAll('_', ' ')}</span>;
}
