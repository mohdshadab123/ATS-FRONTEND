import { useEffect, useState } from 'react'
import api from '../../lib/api'
export default function Settings(){
  const [country,setCountry]=useState('IN')
  const load=async()=>{ const {data}=await api.get('/tenant/settings'); if(data.default_country) setCountry(data.default_country) }
  const save=async()=>{ await api.post('/tenant/settings', {default_country: country}); alert('Saved') }
  useEffect(()=>{ load() },[])
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Tenant Settings</h1>
    <div className='bg-white rounded-xl p-4 shadow flex gap-3 items-end'>
      <div>
        <div className='text-xs uppercase opacity-60 mb-1'>Default Country</div>
        <select className='border p-2 rounded' value={country} onChange={e=>setCountry(e.target.value)}>
          {['IN','UAE','SA','UK','EU','US'].map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <button className='bg-black text-white px-3 py-2 rounded' onClick={save}>Save</button>
    </div>
  </div>
}
