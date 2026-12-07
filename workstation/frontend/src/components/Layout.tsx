import {
  Activity, BrainCircuit, CircleCheck, CircleOff, ClipboardList, FileSearch,
  History, LogOut, Menu, Microscope, Plus, UserCog, X,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { Role, User, ViewName } from '../types';
import { ROLE_LABELS } from '../types';
import { ThemeToggle } from './ThemeToggle';

interface Props {
  view: ViewName;
  onNavigate: (view: ViewName) => void;
  onSignOut: () => Promise<void>;
  user: User;
  children: ReactNode;
  modelReady: boolean;
}

type NavigationItem = { id: ViewName; label: string; icon: typeof Activity; roles?: Role[] };
const workflow: NavigationItem[] = [
  { id: 'dashboard', label: 'Overview', icon: Activity },
  { id: 'new-analysis', label: 'New study', icon: Plus, roles: ['radiologist', 'admin'] },
  { id: 'history', label: 'Cases', icon: History, roles: ['radiologist', 'doctor_surgeon', 'admin'] },
  { id: 'research', label: 'Research results', icon: Microscope, roles: ['researcher_student', 'admin'] },
];
const system: NavigationItem[] = [
  { id: 'model', label: 'About the model', icon: FileSearch },
  { id: 'users', label: 'Users & roles', icon: UserCog, roles: ['admin'] },
  { id: 'admin', label: 'Audit logs', icon: ClipboardList, roles: ['admin'] },
];
const titles: Record<ViewName, string> = {
  dashboard: 'Overview', 'new-analysis': 'New MRI study', history: 'Case library',
  research: 'Research results', model: 'About the model', users: 'Users & roles', admin: 'Audit logs',
};

export function Layout({ view, onNavigate, onSignOut, user, children, modelReady }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const initials = user.full_name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
  const canCreate = user.role === 'radiologist' || user.role === 'admin';
  const navigate = (target: ViewName) => { onNavigate(target); setMobileOpen(false); };
  const signOut = async () => {
    setSigningOut(true);
    try { await onSignOut(); } finally { setSigningOut(false); }
  };
  const links = (items: NavigationItem[]) => items
    .filter((item) => !item.roles || item.roles.includes(user.role))
    .map(({ id, label, icon: Icon }) => (
      <button type="button" key={id} className={`studio-nav-link ${view === id ? 'active' : ''}`}
        onClick={() => navigate(id)} aria-current={view === id ? 'page' : undefined}>
        <Icon size={18} strokeWidth={1.85} /><span>{label}</span>
      </button>
    ));

  return (
    <div className="studio-app" data-ui-version="clinical-studio-v3">
      {mobileOpen && <button className="studio-dimmer" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`studio-sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="studio-brand-row">
          <button type="button" className="studio-brand" onClick={() => navigate('dashboard')}>
            <span className="studio-brand-emblem"><BrainCircuit size={23} strokeWidth={1.9} /></span>
            <span className="studio-brand-type"><strong>NeuroVista</strong><small>Brain MRI review</small></span>
          </button>
          <button type="button" className="studio-close" aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X size={19} /></button>
        </div>
        {canCreate && <button type="button" className="studio-create" onClick={() => navigate('new-analysis')}><Plus size={18} /> New study</button>}
        <nav className="studio-nav" aria-label="Application pages">
          <p className="studio-nav-caption">YOUR WORKSPACE</p>
          {links(workflow.filter((item) => item.id !== 'new-analysis'))}
          <p className="studio-nav-caption">MORE</p>
          {links(system)}
        </nav>
        <div className="studio-sidebar-bottom">
          <div className={`studio-engine ${modelReady ? 'ready' : ''}`}>
            {modelReady ? <CircleCheck size={18} /> : <CircleOff size={18} />}
            <div><strong>{modelReady ? 'Ready to analyze' : 'Model unavailable'}</strong><small>Runs on this computer</small></div>
          </div>
          <div className="studio-account">
            <span className="studio-avatar">{initials}</span>
            <span className="studio-account-name"><strong>{user.full_name}</strong><small>{ROLE_LABELS[user.role]}</small></span>
            <button type="button" className="studio-signout" title="Sign out" aria-label="Sign out" disabled={signingOut} onClick={() => void signOut()}><LogOut size={18} /></button>
          </div>
        </div>
      </aside>
      <div className="studio-main">
        <header className="studio-topbar">
          <button type="button" className="studio-menu" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
          <div className="studio-breadcrumb"><strong>{titles[view]}</strong></div>
          <div className="studio-topbar-right"><span className="studio-research">Research use only</span><ThemeToggle /><span className="studio-top-avatar">{initials}</span></div>
        </header>
        <main className="studio-content">{children}</main>
        <footer className="studio-footer"><span>For research and education. Not for diagnosis.</span></footer>
      </div>
    </div>
  );
}
