import { useEffect, useState } from 'react'
import api from '../../lib/api'
export default function Audit(){
  const [rows,setRows]=useState<any[]>([])
  useEffect(()=>{ (async()=>{ try{ const {data}=await api.get('/audit'); setRows(data) }catch(e){console.warn(e)} })() },[])
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Audit Logs</h1><a className='text-blue-600' href='/api/audit.csv' target='_blank'>Export CSV</a>
    <div className='bg-white rounded-xl shadow overflow-auto'>
      <table className='min-w-full text-sm'>
        <thead><tr className='bg-gray-50 text-left'>
          <th className='p-2'>Time</th><th className='p-2'>User</th><th className='p-2'>Action</th><th className='p-2'>Entity</th><th className='p-2'>Entity ID</th>
        </tr></thead>
        <tbody>
          {rows.map((r:any)=>(<tr key={r.id} className='border-t'>
            <td className='p-2'>{r.created_at}</td><td className='p-2'>{r.user_id || '—'}</td><td className='p-2'>{r.action}</td><td className='p-2'>{r.entity}</td><td className='p-2'>{r.entity_id || '—'}</td>
          </tr>))}
        </tbody>
      </table>
    </div>
  </div>
}