import { AlertTriangle, LoaderCircle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import { useAuth } from './auth/AuthContext';
import { AdminLogs } from './components/AdminLogs';
import { CaseResult } from './components/CaseResult';
import { Dashboard } from './components/Dashboard';
import { History } from './components/History';
import { Layout } from './components/Layout';
import { LoginPage } from './components/LoginPage';
import { ModelInfo } from './components/ModelInfo';
import { ResearchMetrics } from './components/ResearchMetrics';
import { UploadPanel } from './components/UploadPanel';
import { UserManagement } from './components/UserManagement';
import type { AuditEntry, CaseRecord, LogEvent, ModelInfo as ModelInfoType, User, ViewName } from './types';

export default function App() {
  const { user, ready, signOut } = useAuth();

  if (!ready) {
    return <div className="app-loading"><LoaderCircle className="spin" size={38} /><strong>Starting NeuroVista 3D</strong><span>Restoring the secure session…</span></div>;
  }

  if (!user) return <LoginPage />;
  return <AuthenticatedApplication user={user} onSignOut={signOut} />;
}

function AuthenticatedApplication({ user, onSignOut }: { user: User; onSignOut: () => Promise<void> }) {
  const [view, setView] = useState<ViewName>(user.role === 'researcher_student' ? 'research' : 'dashboard');
  const [model, setModel] = useState<ModelInfoType | null>(null);
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [logs, setLogs] = useState<LogEvent[]>([]);
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [selected, setSelected] = useState<CaseRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [globalError, setGlobalError] = useState<string | null>(null);

  const refreshCases = useCallback(async () => {
    try {
      const records = await api.cases();
      setCases(records);
      setGlobalError(null);
      if (selected) {
        const updated = records.find((item) => item.id === selected.id);
        if (updated) setSelected((current) => current?.id === updated.id ? { ...current, ...updated } : current);
      }
    } catch (error) {
      setGlobalError(error instanceof Error ? error.message : 'Could not load cases.');
    }
  }, [selected?.id]);

  const refreshLogs = useCallback(async () => {
    if (user.role !== 'admin') return;
    try {
      const [caseLogs, securityAudit] = await Promise.all([api.logs(), api.audit()]);
      setLogs(caseLogs);
      setAudit(securityAudit);
    } catch (error) {
      setGlobalError(error instanceof Error ? error.message : 'Could not load audit logs.');
    }
  }, [user.role]);

  useEffect(() => {
    Promise.all([api.model(), api.cases()])
      .then(([modelInfo, records]) => {
        setModel(modelInfo);
        setCases(records);
      })
      .catch((error) => setGlobalError(error instanceof Error ? error.message : 'Application startup failed.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const hasActive = cases.some((item) => item.status === 'queued' || item.status === 'processing');
    if (!hasActive) return;
    const timer = window.setInterval(refreshCases, 2500);
    return () => window.clearInterval(timer);
  }, [cases, refreshCases]);

  useEffect(() => {
    if (!selected || (selected.status !== 'queued' && selected.status !== 'processing')) return;
    const poll = async () => {
      try {
        const record = await api.case(selected.id);
        setSelected(record);
        setCases((current) => current.map((item) => item.id === record.id ? record : item));
      } catch (error) {
        setGlobalError(error instanceof Error ? error.message : 'Could not refresh the case.');
      }
    };
    void poll();
    const timer = window.setInterval(poll, 1800);
    return () => window.clearInterval(timer);
  }, [selected?.id, selected?.status]);

  const navigate = (target: ViewName) => {
    setSelected(null);
    setView(target);
    if (target === 'admin') void refreshLogs();
    if (target === 'history' || target === 'dashboard' || target === 'research') void refreshCases();
  };

  const openCase = async (id: string) => {
    try {
      setSelected(await api.case(id));
    } catch (error) {
      setGlobalError(error instanceof Error ? error.message : 'Could not open the case.');
    }
  };

  const deleteCase = async (id: string) => {
    await api.deleteCase(id);
    setCases((current) => current.filter((item) => item.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const created = (record: CaseRecord) => {
    setCases((current) => [record, ...current]);
    setSelected(record);
  };

  const updated = (record: CaseRecord) => {
    setSelected(record);
    setCases((current) => current.map((item) => item.id === record.id ? record : item));
  };

  let page;
  if (selected) {
    page = (
      <CaseResult
        record={selected}
        user={user}
        canReview={user.role !== 'researcher_student'}
        onBack={() => { setSelected(null); setView('history'); void refreshCases(); }}
        onUpdated={updated}
      />
    );
  } else if (view === 'dashboard') {
    page = <Dashboard model={model} cases={cases} role={user.role} onNavigate={navigate} onOpenCase={openCase} />;
  } else if (view === 'new-analysis') {
    page = <UploadPanel onCreated={created} />;
  } else if (view === 'history') {
    page = <History cases={cases} canDelete={user.role === 'admin' || user.role === 'radiologist'} onOpenCase={openCase} onDeleteCase={deleteCase} onRefresh={() => void refreshCases()} />;
  } else if (view === 'model') {
    page = <ModelInfo model={model} />;
  } else if (view === 'research') {
    page = <ResearchMetrics model={model} cases={cases} />;
  } else if (view === 'users') {
    page = <UserManagement currentUser={user} />;
  } else {
    page = <AdminLogs logs={logs} audit={audit} onRefresh={() => void refreshLogs()} />;
  }

  if (loading) {
    return <div className="app-loading"><LoaderCircle className="spin" size={38} /><strong>Opening your workspace</strong><span>Loading the model contract and role-visible cases…</span></div>;
  }

  return (
    <Layout view={view} onNavigate={navigate} onSignOut={onSignOut} user={user} modelReady={Boolean(model)}>
      {globalError && <div className="global-error"><AlertTriangle size={18} />{globalError}<button onClick={() => setGlobalError(null)}>Dismiss</button></div>}
      {page}
    </Layout>
  );
}
