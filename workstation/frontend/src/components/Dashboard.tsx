import { ArrowRight, CheckCircle2, Clock3, FileImage, FileStack, Plus } from 'lucide-react';
import type { CaseRecord, ModelInfo, Role, ViewName } from '../types';
import { StatusPill } from './StatusPill';

interface Props {
  model: ModelInfo | null;
  cases: CaseRecord[];
  onNavigate: (view: ViewName) => void;
  onOpenCase: (id: string) => void;
  role: Role;
}

export function Dashboard({ cases, onNavigate, onOpenCase, role }: Props) {
  const canUpload = role === 'radiologist' || role === 'admin';
  const canOpen = role !== 'researcher_student';
  const completed = cases.filter((item) => item.status === 'completed').length;
  const active = cases.filter((item) => item.status === 'processing' || item.status === 'queued').length;
  const latest = cases.slice(0, 6);

  return <div className="page-stack studio-dashboard">
    <section className="studio-page-intro">
      <div><h1>Your MRI studies</h1><p>Find a previous case or start a new one.</p></div>
      {canUpload && <button className="button primary" onClick={() => onNavigate('new-analysis')}><Plus size={18} /> New analysis</button>}
    </section>

    <section className="studio-summary-cards" aria-label="Case summary">
      <article><div><FileStack size={19} /><span>All studies</span></div><strong>{cases.length}</strong></article>
      <article><div><CheckCircle2 size={19} /><span>Completed</span></div><strong>{completed}</strong></article>
      <article><div><Clock3 size={19} /><span>In progress</span></div><strong>{active}</strong></article>

    </section>

    <section className="studio-dashboard-grid">
      <article className="panel studio-recent-studies">
        <div className="studio-panel-heading"><div><h2>Recent studies</h2></div>{canOpen && <button className="studio-text-action" onClick={() => onNavigate('history')}>All cases <ArrowRight size={16} /></button>}</div>
        <div className="studio-table-scroll"><table className="studio-study-table">
          <thead><tr><th>STUDY</th><th>DATE</th><th>STATUS</th><th aria-label="Open" /></tr></thead>
          <tbody>{latest.length ? latest.map((item) => <tr key={item.id} onClick={() => canOpen && onOpenCase(item.id)} className={canOpen ? 'clickable' : ''}>
            <td><span className="studio-study-name"><span className="studio-study-icon"><FileImage size={18} /></span><span><strong>{item.label}</strong></span></span></td>
            <td>{new Date(item.created_at).toLocaleDateString()}</td><td><StatusPill status={item.status} /></td>
            <td>{canOpen && <button type="button" className="studio-row-open" aria-label={`Open ${item.label}`} onClick={(event) => { event.stopPropagation(); onOpenCase(item.id); }}><ArrowRight size={17} /></button>}</td>
          </tr>) : <tr><td colSpan={4}><div className="studio-no-studies"><FileImage size={26} /><strong>No studies yet</strong><span>Start with a new MRI analysis.</span></div></td></tr>}</tbody>
        </table></div>
      </article>

    </section>
  </div>;
}
