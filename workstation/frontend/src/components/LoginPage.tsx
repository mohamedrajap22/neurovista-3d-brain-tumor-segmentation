import {
  ArrowRight, BrainCircuit, Eye, EyeOff, LockKeyhole, ScanLine,
  Stethoscope, Microscope, UserCog, CheckCircle2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAuth } from '../auth/AuthContext';
import type { Role } from '../types';
import { ROLE_LABELS } from '../types';
import { ThemeToggle } from './ThemeToggle';

const DEMO_ACCOUNTS: Array<{
  role: Role;
  email: string;
  password: string;
  icon: typeof ScanLine;
}> = [
  { role: 'radiologist', email: 'radiologist@neurovista.local', password: 'Radio123!', icon: ScanLine },
  { role: 'doctor_surgeon', email: 'doctor@neurovista.local', password: 'Doctor123!', icon: Stethoscope },
  { role: 'researcher_student', email: 'researcher@neurovista.local', password: 'Research123!', icon: Microscope },
  { role: 'admin', email: 'admin@neurovista.local', password: 'Admin123!', icon: UserCog },
];

export function LoginPage() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDemo, setSelectedDemo] = useState<Role | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      await signIn(email.trim(), password);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Sign in failed. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  const chooseDemo = (account: (typeof DEMO_ACCOUNTS)[number]) => {
    setEmail(account.email);
    setPassword(account.password);
    setSelectedDemo(account.role);
    setError(null);
  };

  return (
    <main className="nv-login-page">
      <section className="nv-login-intro" aria-label="About NeuroVista">
        <div className="nv-login-brand">
          <span className="nv-brand-icon"><BrainCircuit size={23} strokeWidth={1.8} /></span>
          <div><strong>NeuroVista</strong><small>IMAGING WORKSTATION</small></div>
        </div>

        <div className="nv-login-intro-content">
          <div className="nv-login-eyebrow"><span className="nv-login-dot" /> RESEARCH WORKSPACE</div>
          <h1>Brain MRI analysis,<br />all in one place.</h1>
          <p>Review MRI studies, inspect predicted tumour regions, and document your findings in a clear, focused workspace.</p>

          <div className="nv-login-capabilities" aria-label="Workstation capabilities">
            <div><CheckCircle2 size={18} /> <span>MRI review in 2D and 3D</span></div>
            <div><CheckCircle2 size={18} /> <span>Segmentation with your trained model</span></div>
            <div><CheckCircle2 size={18} /> <span>Case notes and downloadable reports</span></div>
          </div>
        </div>

        <p className="nv-login-intro-footer">NeuroVista V5 · Local research edition</p>
      </section>

      <section className="nv-login-right" aria-label="Sign in">
        <header className="nv-login-right-header"><ThemeToggle /></header>
        <div className="nv-login-form-wrap">
          <div className="nv-login-form-head">
            <span className="nv-login-lock"><LockKeyhole size={20} /></span>
            <h2>Sign in</h2>
            <p>Welcome back. Enter your account details to continue.</p>
          </div>

          <form className="nv-login-form" onSubmit={submit}>
            <label htmlFor="nv-email">Email address</label>
            <input
              id="nv-email"
              type="email"
              autoComplete="username"
              autoFocus
              required
              placeholder="name@workstation.local"
              value={email}
              onChange={(event) => { setEmail(event.target.value); setSelectedDemo(null); }}
            />

            <label htmlFor="nv-password">Password</label>
            <div className="nv-password-wrap">
              <input
                id="nv-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                minLength={8}
                required
                placeholder="Enter your password"
                value={password}
                onChange={(event) => { setPassword(event.target.value); setSelectedDemo(null); }}
              />
              <button
                type="button"
                className="nv-password-toggle"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>

            {error && <div className="nv-login-error" role="alert">{error}</div>}
            <button className="nv-login-submit" type="submit" disabled={loading}>
              <span>{loading ? 'Signing in…' : 'Continue to workstation'}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>

          <details className="nv-demo-access">
            <summary>Use a demo account</summary>
            <p>For testing only. Select a role to fill in the demo credentials.</p>
            <div className="nv-demo-grid">
              {DEMO_ACCOUNTS.map((account) => {
                const Icon = account.icon;
                return (
                  <button
                    key={account.role}
                    type="button"
                    className={selectedDemo === account.role ? 'nv-demo-role selected' : 'nv-demo-role'}
                    onClick={() => chooseDemo(account)}
                    aria-pressed={selectedDemo === account.role}
                  >
                    <Icon size={17} />
                    <span>{ROLE_LABELS[account.role]}</span>
                    {selectedDemo === account.role && <CheckCircle2 size={15} className="nv-demo-selected" />}
                  </button>
                );
              })}
            </div>
          </details>
        </div>
        <footer className="nv-login-right-footer">For research and education only · Not intended for clinical diagnosis</footer>
      </section>
    </main>
  );
}
