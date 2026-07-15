import { AlertTriangle, KeyRound, Plus, RefreshCw, ShieldCheck, UserCog, UserRoundCheck, UserRoundX } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { api } from '../api';
import type { Role, User } from '../types';
import { ROLE_DESCRIPTIONS, ROLE_LABELS } from '../types';

interface Props {
  currentUser: User;
}

const roles: Role[] = ['radiologist', 'doctor_surgeon', 'researcher_student', 'admin'];

export function UserManagement({ currentUser }: Props) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('radiologist');

  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      setUsers(await api.users());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void refresh(); }, []);

  const create = async (event: FormEvent) => {
    event.preventDefault();
    setCreating(true);
    setError(null);
    try {
      const user = await api.createUser({ email, full_name: fullName, password, role });
      setUsers((current) => [...current, user]);
      setFullName('');
      setEmail('');
      setPassword('');
      setRole('radiologist');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not create user.');
    } finally {
      setCreating(false);
    }
  };

  const update = async (id: string, payload: { role?: Role; is_active?: boolean; password?: string }) => {
    setError(null);
    try {
      const updated = await api.updateUser(id, payload);
      setUsers((current) => current.map((item) => item.id === updated.id ? updated : item));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not update user.');
    }
  };

  const resetPassword = async (user: User) => {
    const passwordValue = window.prompt(`Enter a new password for ${user.full_name} (minimum 8 characters):`);
    if (!passwordValue) return;
    await update(user.id, { password: passwordValue });
    window.alert('Password updated successfully.');
  };

  return (
    <div className="page-stack">
      <section className="page-heading split-heading">
        <div><p className="section-kicker"><UserCog size={17} /> Administrator only</p><h2>User and role management</h2><p>Create accounts and control exactly which capabilities each person receives.</p></div>
        <button className="button secondary" onClick={() => void refresh()}><RefreshCw size={17} /> Refresh</button>
      </section>

      {error && <div className="error-banner standalone"><AlertTriangle size={18} /> {error}</div>}

      <section className="two-column-grid user-management-grid">
        <article className="panel">
          <div className="panel-header"><div><p className="section-kicker"><Plus size={16} /> New account</p><h3>Create an authorised user</h3></div></div>
          <form className="form-grid" onSubmit={create}>
            <label className="field"><span>Full name</span><input required minLength={2} value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="e.g. Dr. Ahmed Hassan" /></label>
            <label className="field"><span>Email address</span><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="user@hospital.org" /></label>
            <label className="field"><span>Temporary password</span><input required type="password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" /></label>
            <label className="field"><span>System role</span><select value={role} onChange={(event) => setRole(event.target.value as Role)}>{roles.map((value) => <option value={value} key={value}>{ROLE_LABELS[value]}</option>)}</select></label>
            <div className="role-permission-note"><ShieldCheck size={18} /><div><strong>{ROLE_LABELS[role]}</strong><p>{ROLE_DESCRIPTIONS[role]}</p></div></div>
            <button className="button primary" type="submit" disabled={creating}><Plus size={17} /> {creating ? 'Creating…' : 'Create account'}</button>
          </form>
        </article>

        <article className="panel users-panel">
          <div className="panel-header"><div><p className="section-kicker"><UserRoundCheck size={16} /> Directory</p><h3>{users.length} registered account{users.length === 1 ? '' : 's'}</h3></div></div>
          {loading ? <div className="empty-state compact">Loading users…</div> : (
            <div className="user-list">
              {users.map((user) => (
                <div className="user-row" key={user.id}>
                  <div className="user-avatar">{user.full_name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</div>
                  <div className="user-identity"><strong>{user.full_name}{user.id === currentUser.id && <em> You</em>}</strong><span>{user.email}</span><small>Last login: {user.last_login_at ? new Date(user.last_login_at).toLocaleString() : 'Never'}</small></div>
                  <select value={user.role} disabled={user.id === currentUser.id} onChange={(event) => void update(user.id, { role: event.target.value as Role })}>{roles.map((value) => <option value={value} key={value}>{ROLE_LABELS[value]}</option>)}</select>
                  <button className="icon-button" title="Reset password" onClick={() => void resetPassword(user)}><KeyRound size={16} /></button>
                  <button className={user.is_active ? 'account-state active' : 'account-state inactive'} disabled={user.id === currentUser.id} onClick={() => void update(user.id, { is_active: !user.is_active })}>
                    {user.is_active ? <><UserRoundCheck size={15} /> Active</> : <><UserRoundX size={15} /> Disabled</>}
                  </button>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>
    </div>
  );
}
