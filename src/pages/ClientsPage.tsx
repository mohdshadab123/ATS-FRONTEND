import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ClientsPage(){
  const [list, setList] = useState<any[]>([]);
  useEffect(()=>{ axios.get('/api/clients').then(r=> setList(r.data || [])); }, []);
  const create = async ()=>{
    const name = prompt('Client name');
    if(!name) return;
    await axios.post('/api/clients', { name });
    const r = await axios.get('/api/clients');
    setList(r.data || []);
  }
  return (
    <div>
      <h2>Clients</h2>
      <button onClick={create}>+ New Client</button>
      <ul>{list.map(c=> <li key={c.id}>{c.name}</li>)}</ul>
    </div>
  )
}
