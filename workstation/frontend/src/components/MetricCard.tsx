import type { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  value: string;
  helper?: string;
  icon: LucideIcon;
}

export function MetricCard({ label, value, helper, icon: Icon }: Props) {
  return (
    <article className="metric-card">
      <div className="metric-icon"><Icon size={20} /></div>
      <div>
        <p className="metric-label">{label}</p>
        <strong className="metric-value">{value}</strong>
        {helper && <p className="metric-helper">{helper}</p>}
      </div>
    </article>
  );
}
