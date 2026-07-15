import {
  Activity,
  Brain,
  Database,
  FileSearch,
  History,
  LogOut,
  Menu,
  Microscope,
  Plus,
  UserCog,
  X,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { Role, User, ViewName } from '../types';
import { ROLE_LABELS } from '../types';

interface Props {
  view: ViewName;
  onNavigate: (view: ViewName) => void;
  onSignOut: () => Promise<void>;
  user: User;
  children: ReactNode;
  modelReady: boolean;
}

interface NavigationItem {
  id: ViewName;
  label: string;
  icon: typeof Activity;
  roles?: Role[];
}

const primaryNavigation: NavigationItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Activity },
  { id: 'new-analysis', label: 'New analysis', icon: Plus, roles: ['radiologist', 'admin'] },
  { id: 'history', label: 'Cases', icon: History, roles: ['radiologist', 'doctor_surgeon', 'admin'] },
  { id: 'research', label: 'Metrics', icon: Microscope, roles: ['researcher_student', 'admin'] },
];

const secondaryNavigation: NavigationItem[] = [
  { id: 'model', label: 'Model information', icon: FileSearch },
  { id: 'users', label: 'Users', icon: UserCog, roles: ['admin'] },
  { id: 'admin', label: 'Audit log', icon: Database, roles: ['admin'] },
];

export function Layout({ view, onNavigate, onSignOut, user, children, modelReady }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const navigate = (target: ViewName) => {
    onNavigate(target);
    setMobileOpen(false);
  };

  const signOut = async () => {
    setSigningOut(true);
    try {
      await onSignOut();
    } finally {
      setSigningOut(false);
    }
  };

  const primary = primaryNavigation.filter((item) => !item.roles || item.roles.includes(user.role));
  const secondary = secondaryNavigation.filter((item) => !item.roles || item.roles.includes(user.role));
  const initials = user.full_name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="clinical-app-shell">
      <header className="clinical-topbar">
        <button className="icon-button clinical-mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>

        <button className="clinical-brand" onClick={() => navigate('dashboard')}>
          <span className="clinical-brand-mark"><Brain size={24} /></span>
          <span><strong>NeuroVista</strong><small>Imaging Workstation</small></span>
        </button>

        <nav className={mobileOpen ? 'clinical-nav mobile-open' : 'clinical-nav'} aria-label="Primary navigation">
          <div className="clinical-mobile-nav-head">
            <strong>Navigation</strong>
            <button className="icon-button" onClick={() => setMobileOpen(false)}><X size={19} /></button>
          </div>
          {primary.map(({ id, label, icon: Icon }) => (
            <button key={id} className={view === id ? 'clinical-nav-item active' : 'clinical-nav-item'} onClick={() => navigate(id)}>
              <Icon size={16} /><span>{label}</span>
            </button>
          ))}
          <div className="clinical-nav-divider" />
          {secondary.map(({ id, label, icon: Icon }) => (
            <button key={id} className={view === id ? 'clinical-nav-item secondary active' : 'clinical-nav-item secondary'} onClick={() => navigate(id)}>
              <Icon size={16} /><span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="clinical-account">
          <span className={modelReady ? 'model-state online' : 'model-state'} title={modelReady ? 'Model ready' : 'Model unavailable'} />
          <span className="clinical-avatar">{initials}</span>
          <span className="clinical-user-copy"><strong>{user.full_name}</strong><small>{ROLE_LABELS[user.role]}</small></span>
          <button className="button ghost compact-signout" disabled={signingOut} onClick={() => void signOut()}><LogOut size={16} /> Sign out</button>
        </div>
      </header>

      <main className="clinical-content">{children}</main>
      {mobileOpen && <button className="clinical-mobile-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />}
    </div>
  );
}
