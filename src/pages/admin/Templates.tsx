import { useState, useEffect } from 'react'
import api from '../../lib/api'
export default function Templates(){
  const [file,setFile]=useState<File|null>(null)
  const [rows,setRows]=useState<any[]>([])
  const upload=async()=>{ if(!file) return; const form=new FormData(); form.append('template',file); await api.post('/templates/upload',form); load() }
  const load=async()=>{ try{ const {data}=await api.get('/templates/list'); setRows(data) }catch(e){}
  }
  useEffect(()=>{ load() },[])
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Offer Templates</h1>
    <div className='bg-white p-4 rounded-xl shadow flex gap-2 items-center'>
      <input type='file' onChange={e=>setFile(e.target.files?.[0]||null)} />
      <button className='bg-black text-white px-3 py-2 rounded' onClick={upload}>Upload</button>
    </div>
    <div className='bg-white rounded-xl shadow'>
      <table className='min-w-full text-sm'>
        <thead><tr className='bg-gray-50 text-left'><th className='p-2'>Name</th><th className='p-2'>Type</th></tr></thead>
        <tbody>{rows.map((r:any)=>(<tr key={r.id} className='border-t'><td className='p-2'>{r.name}</td><td className='p-2'>{r.content_type}</td></tr>))}</tbody>
      </table>
    </div>
  </div>
}