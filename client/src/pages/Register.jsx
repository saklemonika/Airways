import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { errMsg } from '../api';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' });
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try { await register(f); nav('/'); } catch (e) { setErr(errMsg(e)); }
  };
  return (
    <form className="card auth" onSubmit={submit}>
      <h2>Create account</h2>
      {err && <p className="err">{err}</p>}
      <label>Full name<input required value={f.name} onChange={set('name')} /></label>
      <label>Email<input type="email" required value={f.email} onChange={set('email')} /></label>
      <label>Phone<input value={f.phone} onChange={set('phone')} /></label>
      <label>Password (min 6)<input type="password" minLength={6} required value={f.password} onChange={set('password')} /></label>
      <button className="btn">Sign up</button>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
