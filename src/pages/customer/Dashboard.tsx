import { useEffect, useState } from 'react'
import api from '../../lib/api'
export default function CustomerDashboard(){
  const [list,setList]=useState<any[]>([])
  useEffect(()=>{ (async()=>{ const {data}=await api.get('/customer/bgc-pending'); setList(data) })() },[])
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Customer: BGC/KYC Reviews</h1>
    <div className='bg-white rounded-xl shadow divide-y'>
      {list.map(r=>(<div key={r.id} className='p-3 flex justify-between'>
        <span>{r.candidate_id}</span>
        <a className='text-blue-600' href='#'>Review details</a>
      </div>))}
    </div>
  </div>
}