import { useState } from 'react'
import api from '../../lib/api'
export default function DocAI(){
  const [docType,setDocType]=useState('passport')
  const [file,setFile]=useState<File|null>(null)
  const [out,setOut]=useState<any>(null)
  const extract=async()=>{ if(!file) return; const fd=new FormData(); fd.append('doc_type',docType); fd.append('file',file); const {data}=await api.post('/documents/extract', fd); setOut(data) }
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Document AI</h1>
    <div className='bg-white rounded-xl p-4 shadow grid md:grid-cols-4 gap-3 items-end'>
      <select className='border p-2 rounded' value={docType} onChange={e=>setDocType(e.target.value)}>
        <option value='passport'>Passport</option>
        <option value='emirates_id'>Emirates ID</option>
        <option value='iqama'>Iqama</option>
        <option value='aadhaar'>Aadhaar</option>
        <option value='pan'>PAN</option>
      </select>
      <input type='file' onChange={e=>setFile(e.target.files?.[0]||null)} />
      <button className='bg-black text-white px-3 py-2 rounded' onClick={extract}>Extract & Verify</button>
    </div>
    {out && <div className='bg-white rounded-xl p-4 shadow'>
      <div className='text-sm opacity-70 mb-2'>Fraud score: <b>{out.fraud_score}</b></div>
      <pre className='text-xs bg-gray-50 p-2 rounded overflow-auto'>{JSON.stringify(out.fields, null, 2)}</pre>
    </div>}
  </div>
}
