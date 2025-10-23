import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { api } from './lib/api';
import Navbar from './components/Navbar';
import Protected from './components/Protected';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Account from './pages/Account';
import Notes from './pages/Notes';

export default function App(){
  const [user, setUser] = useState(null);
  useEffect(() => { api('/me').then(({user})=>setUser(user)).catch(()=>{}); }, []);
  const logout = async () => { await api('/auth/logout', { method: 'POST' }); setUser(null); };

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={logout} />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/pricing" element={<Pricing/>} />
        <Route path="/login" element={<Login onAuthed={setUser}/>} />
        <Route path="/register" element={<Register onAuthed={setUser}/>} />
        <Route path="/account" element={<Protected user={user}><Account/></Protected>} />
        <Route path="/dashboard" element={<Protected user={user}><Dashboard/></Protected>} />
        <Route path="/notes" element={<Protected user={user}><Notes/></Protected>} />
      </Routes>
    </BrowserRouter>
  );
}
