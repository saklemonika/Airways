import { useEffect, useState } from 'react';
import api, { errMsg } from '../api';
import { useAuth } from '../AuthContext';

// fields: [{key,label,type?,options?}]  — reusable admin CRUD table + form
export default function CrudPage({ title, endpoint, fields, empty }) {
  const { user } = useAuth();
  const canEdit = user.role === 'admin';
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [err, setErr] = useState('');

  const load = () => api.get(endpoint).then((r) => setRows(r.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      editId ? await api.put(`${endpoint}/${editId}`, form) : await api.post(endpoint, form);
      setForm(empty); setEditId(null); load();
    } catch (e) { setErr(errMsg(e)); }
  };
  const remove = async (id) => { if (confirm('Delete this record?')) { await api.delete(`${endpoint}/${id}`); load(); } };
  const edit = (r) => { setEditId(r._id); setForm(Object.fromEntries(fields.map((f) => [f.key, r[f.key]]))); };

  return (
    <>
      <h2>{title}</h2>
      {canEdit ? (
        <form className="inline-form" onSubmit={submit}>
          {fields.map((f) => (
            <label key={f.key}>{f.label}
              {f.options ? (
                <select value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
              ) : f.type === 'checkbox' ? (
                <input type="checkbox" checked={!!form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.checked })} />
              ) : (
                <input type={f.type || 'text'} value={form[f.key] ?? ''} required={f.required}
                  onChange={(e) => setForm({ ...form, [f.key]: f.type === 'number' ? Number(e.target.value) : e.target.value })} />
              )}
            </label>
          ))}
          <button className="btn">{editId ? 'Save changes' : 'Add'}</button>
          {editId && <button type="button" className="btn ghost" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
        </form>
      ) : <p className="muted">Staff accounts can view this list. Only admins can change it.</p>}
      {err && <p className="err">{err}</p>}
      <table>
        <thead><tr>{fields.map((f) => <th key={f.key}>{f.label}</th>)}{canEdit && <th />}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r._id}>
              {fields.map((f) => <td key={f.key}>{typeof r[f.key] === 'boolean' ? (r[f.key] ? 'Yes' : 'No') : r[f.key]}</td>)}
              {canEdit && <td className="actions"><button className="link" onClick={() => edit(r)}>Edit</button><button className="link danger" onClick={() => remove(r._id)}>Delete</button></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
