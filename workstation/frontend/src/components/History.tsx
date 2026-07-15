import { AlertTriangle, Eye, FileScan, RefreshCw, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CaseRecord } from '../types';
import { StatusPill } from './StatusPill';

interface Props {
  cases: CaseRecord[];
  onOpenCase: (id: string) => void;
  onDeleteCase: (id: string) => Promise<void>;
  onRefresh: () => void;
  canDelete: boolean;
}

export function History({ cases, onOpenCase, onDeleteCase, onRefresh, canDelete }: Props) {
  const [query, setQuery] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return cases;
    return cases.filter((item) =>
      item.id.includes(normalized) ||
      item.label.toLowerCase().includes(normalized) ||
      item.status.includes(normalized),
    );
  }, [cases, query]);

  const remove = async (id: string) => {
    if (!window.confirm('Delete this local case, its outputs and audit records?')) return;
    setDeleting(id);
    try {
      await onDeleteCase(id);
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="page-stack">
      <section className="page-heading split-heading">
        <div>
          <p className="section-kicker"><FileScan size={17} /> Case repository</p>
          <h2>Processed MRI cases</h2>
          <p>Open the cases available to your account. Upload and destructive actions depend on your assigned role.</p>
        </div>
        <button className="button secondary" onClick={onRefresh}><RefreshCw size={17} /> Refresh</button>
      </section>

      <section className="panel history-panel">
        <div className="history-toolbar">
          <label className="search-field"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search case ID, label or status" /></label>
          <span>{filtered.length} case{filtered.length === 1 ? '' : 's'}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state"><FileScan size={34} /><strong>No matching cases</strong><p>Start a new analysis or change the search text.</p></div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Case</th><th>Input</th><th>Created</th><th>Progress</th><th>Review</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.label}</strong><small>{item.id}</small></td>
                    <td><span className="input-tag">{item.input_type}</span><small>{item.inference_profile}</small></td>
                    <td>{new Date(item.created_at).toLocaleDateString()}<small>{new Date(item.created_at).toLocaleTimeString()}</small></td>
                    <td><StatusPill status={item.status} />{item.status === 'processing' && <small>{item.progress}% · {item.stage}</small>}{item.status === 'failed' && <small className="error-text"><AlertTriangle size={13} /> {item.error}</small>}</td>
                    <td><StatusPill status={item.review_status} /><small>{item.reviewer || 'No reviewer'}</small></td>
                    <td>
                      <div className="table-actions">
                        <button className="icon-button" onClick={() => onOpenCase(item.id)} title="Open case"><Eye size={17} /></button>
                        {canDelete && <button className="icon-button danger-button" disabled={item.status === 'processing' || deleting === item.id} onClick={() => remove(item.id)} title="Delete case"><Trash2 size={17} /></button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
