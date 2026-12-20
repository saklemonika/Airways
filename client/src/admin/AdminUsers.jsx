import { useEffect, useState } from 'react';
import api from '../api';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const load = () => api.get('/admin/users').then((r) => setUsers(r.data));
  useEffect(() => { load(); }, []);
  const setRole = async (id, role) => { await api.put(`/admin/users/${id}/role`, { role }); load(); };
  return (
    <>
      <h2>Users &amp; roles</h2>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th></tr></thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}><td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td>
              <td><select value={u.role} onChange={(e) => setRole(u._id, e.target.value)}>
                <option>passenger</option><option>staff</option><option>admin</option></select></td></tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
