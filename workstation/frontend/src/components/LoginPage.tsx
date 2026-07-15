import {
  Brain,
  Eye,
  EyeOff,
  LockKeyhole,
  LogIn,
  Microscope,
  ScanLine,
  Stethoscope,
  UserCog,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAuth } from '../auth/AuthContext';
import type { Role } from '../types';
import { ROLE_LABELS } from '../types';

const DEMO_ACCOUNTS: Array<{
  role: Role;
  email: string;
  password: string;
  icon: typeof UserCog;
}> = [
  { role: 'radiologist', email: 'radiologist@neurovista.local', password: 'Radio123!', icon: ScanLine },
  { role: 'doctor_surgeon', email: 'doctor@neurovista.local', password: 'Doctor123!', icon: Stethoscope },
  { role: 'researcher_student', email: 'researcher@neurovista.local', password: 'Research123!', icon: Microscope },
  { role: 'admin', email: 'admin@neurovista.local', password: 'Admin123!', icon: UserCog },
];

export function LoginPage() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('radiologist@neurovista.local');
  const [password, setPassword] = useState('Radio123!');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signIn(email.trim(), password);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  const chooseDemo = (account: (typeof DEMO_ACCOUNTS)[number]) => {
    setEmail(account.email);
    setPassword(account.password);
    setError(null);
  };

  return (
    <main className="professional-login-page">
      <section className="professional-login-visual">
        <div className="professional-login-brand">
          <span><Brain size={29} /></span>
          <div><strong>NeuroVista</strong><small>Imaging Workstation</small></div>
        </div>
        <div className="professional-login-copy">
          <p>Multimodal MRI review</p>
          <h1>Brain tumour segmentation in one focused workspace.</h1>
          <span>Upload aligned T1, T1CE, T2 and FLAIR volumes, inspect the predicted region in three planes, and review the interactive 3D reconstruction.</span>
        </div>
        <div className="login-volume-art" aria-hidden="true">
          <Brain size={180} strokeWidth={0.55} />
          <i />
        </div>
      </section>

      <section className="professional-login-form-side">
        <div className="professional-login-card">
          <div className="professional-login-heading">
            <span><LockKeyhole size={20} /></span>
            <div><p>Secure access</p><h2>Sign in</h2></div>
          </div>

          <form onSubmit={submit} className="login-form">
            <label className="field">
              <span>Email address</span>
              <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            <label className="field">
              <span>Password</span>
              <div className="password-field">
                <input type={showPassword ? 'text' : 'password'} autoComplete="current-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>
            {error && <div className="login-error">{error}</div>}
            <button className="button primary large login-submit" disabled={loading} type="submit">
              <LogIn size={18} /> {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="demo-divider"><span>Demo accounts</span></div>
          <div className="professional-account-grid">
            {DEMO_ACCOUNTS.map((account) => {
              const Icon = account.icon;
              return (
                <button
                  key={account.role}
                  type="button"
                  className={email === account.email ? 'professional-account selected' : 'professional-account'}
                  onClick={() => chooseDemo(account)}
                >
                  <Icon size={17} />
                  <span>{ROLE_LABELS[account.role]}</span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="professional-login-footnote">Access is controlled by user role and recorded in the audit log.</p>
      </section>
    </main>
  );
}
