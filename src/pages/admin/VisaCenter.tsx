import { useEffect, useState } from 'react'
import api from '../../lib/api'
export default function VisaCenter(){
  const [exp,setExp]=useState<any[]>([])
  useEffect(()=>{ (async()=>{ const {data}=await api.get('/visas/expiring?days=90'); setExp(data) })() },[])
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Visa Center</h1>
    <div className='bg-white rounded-xl shadow overflow-auto'>
      <div className='p-3 font-medium border-b'>Expiring Visas (90 days)</div>
      <table className='min-w-full text-sm'><thead><tr className='bg-gray-50 text-left'><th className='p-2'>Visa</th><th className='p-2'>Country</th><th className='p-2'>Expiry</th><th className='p-2'>Status</th></tr></thead>
      <tbody>{exp.map((r:any)=>(<tr key={r.id} className='border-t'><td className='p-2'>{r.id}</td><td className='p-2'>{r.country}</td><td className='p-2'>{r.expiry_date?.slice(0,10)}</td><td className='p-2'>{r.status}</td></tr>))}</tbody></table>
    </div>
  </div>
}
