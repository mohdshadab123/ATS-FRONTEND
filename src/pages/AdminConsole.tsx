import React, {useState, useEffect} from 'react';
import axios from 'axios';
export default function AdminConsole(){
  const [users,setUsers]=useState([]);
  useEffect(()=>{ axios.get('/api/users').then(r=> setUsers(r.data || [])); }, []);
  return (<div className='card'><h3>Admin Console</h3><div><h4>Users</h4><ul>{users.map((u:any)=>(<li key={u.id}>{u.email} ({u.role})</li>))}</ul></div></div>);
}
