import { useState } from 'react';
import { api } from '../lib/api';

export default function Register({ onAuthed }){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    const { user } = await api('/auth/register', { method: 'POST', body: JSON.stringify({ email, password, name })});
    onAuthed(user);
  };
  return (
    <form className="p-6 space-y-3 max-w-sm" onSubmit={submit}>
      <input className="border p-2 w-full" placeholder="name" value={name} onChange={e=>setName(e.target.value)} />
      <input className="border p-2 w-full" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="border p-2 w-full" placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="border px-3 py-2">Create account</button>
    </form>
  );
}
