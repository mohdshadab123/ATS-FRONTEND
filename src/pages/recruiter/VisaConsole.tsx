import { useEffect, useState } from 'react'
import api from '../../lib/api'
export default function VisaConsole(){
  const [apps,setApps]=useState<any[]>([])
  useEffect(()=>{ (async()=>{ /* Could add list endpoint; for brevity show expiring visas */ const {data}=await api.get('/visas/expiring?days=120'); setApps(data) })() },[])
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Visa Console</h1>
    <div className='bg-white rounded-xl shadow overflow-auto'>
      <div className='p-3 font-medium border-b'>Expiring Visas (120 days)</div>
      <table className='min-w-full text-sm'><thead><tr className='bg-gray-50 text-left'><th className='p-2'>Visa</th><th className='p-2'>Country</th><th className='p-2'>Expiry</th></tr></thead>
      <tbody>{apps.map((r:any)=>(<tr key={r.id} className='border-t'><td className='p-2'>{r.id}</td><td className='p-2'>{r.country}</td><td className='p-2'>{r.expiry_date?.slice(0,10)}</td></tr>))}</tbody></table>
    </div>
  </div>
}
