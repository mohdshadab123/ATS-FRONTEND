import React, { useState } from 'react';
import axios from 'axios';

export default function Login(){ 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = async ()=>{
    try{
      const r = await axios.post('/api/login', { email, password });
      const token = r.data.access_token;
      localStorage.setItem('token', token);
      alert('Logged in (token saved)');
    }catch(e){ alert('Login failed'); }
  };
  return (
    <div>
      <h2>Login</h2>
      <div><input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /></div>
      <div><input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /></div>
      <button onClick={login}>Login</button>
    </div>
  )
}
