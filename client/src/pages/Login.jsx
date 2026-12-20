import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { errMsg } from '../api';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try { const u = await login(f.email, f.password); nav(loc.state?.from || (u.role === 'passenger' ? '/' : '/admin')); }
    catch (e) { setErr(errMsg(e)); }
  };
  return (
    <form className="card auth" onSubmit={submit}>
      <h2>Log in</h2>
      {err && <p className="err">{err}</p>}
      <label>Email<input type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      <label>Password<input type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
      <button className="btn">Log in</button>
      <p>New here? <Link to="/register">Create an account</Link></p>
      <small className="hint">Demo: user@airline.com / user123 · admin@airline.com / admin123</small>
    </form>
  );
}
