import { Database, RefreshCw, ShieldCheck, TerminalSquare } from 'lucide-react';
import type { AuditEntry, LogEvent } from '../types';

export function AdminLogs({ logs, audit, onRefresh }: { logs: LogEvent[]; audit: AuditEntry[]; onRefresh: () => void }) {
  return (
    <div className="page-stack">
      <section className="page-heading split-heading">
        <div><p className="section-kicker"><Database size={17} /> Administrator only</p><h2>Security and processing audit</h2><p>Authentication, account administration, uploads, clinical reviews and inference events are traceable.</p></div>
        <button className="button secondary" onClick={onRefresh}><RefreshCw size={17} /> Refresh logs</button>
      </section>

      <section className="panel log-panel">
        <div className="panel-header log-section-heading"><div><p className="section-kicker"><ShieldCheck size={16} /> Security audit</p><h3>Account and access events</h3></div></div>
        {audit.length === 0 ? <div className="empty-state compact"><TerminalSquare size={30} /><strong>No security events</strong><p>Sign-ins and account changes will appear here.</p></div> : (
          <div className="log-list">
            {audit.map((event) => <div className="log-row security-log-row" key={`audit-${event.id}`}>
              <span className="log-dot" /><div className="log-time">{new Date(event.timestamp).toLocaleString()}</div><div className="log-stage">{event.action.replaceAll('.', ' ')}</div><div className="log-case">{event.user_email || 'Anonymous'}</div><div className="log-message">{event.detail || '—'}</div>
            </div>)}
          </div>
        )}
      </section>

      <section className="panel log-panel">
        <div className="panel-header log-section-heading"><div><p className="section-kicker"><Database size={16} /> Case processing</p><h3>Inference and review events</h3></div></div>
        {logs.length === 0 ? (
          <div className="empty-state"><TerminalSquare size={34} /><strong>No case events recorded</strong><p>Logs appear after an MRI case is uploaded.</p></div>
        ) : (
          <div className="log-list">
            {logs.map((event) => (
              <div className={`log-row log-${event.level}`} key={event.id}>
                <span className="log-dot" /><div className="log-time">{new Date(event.timestamp).toLocaleString()}</div><div className="log-stage">{event.stage.replaceAll('_', ' ')}</div><div className="log-case">{event.case_id}</div><div className="log-message">{event.message}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
