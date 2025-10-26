import { useState } from 'react'
import api from '../../lib/api'
export default function SmartUpload(){
  const [candidateId,setCandidateId]=useState('')
  const [docType,setDocType]=useState('passport')
  const [file,setFile]=useState<File|null>(null)
  const [fields,setFields]=useState<any>({})
  const extract=async()=>{ if(!file) return; const fd=new FormData(); fd.append('doc_type',docType); fd.append('file',file); const {data}=await api.post('/documents/extract', fd); setFields(data.fields) }
  const save=async()=>{ await api.post('/documents/ingest-to/candidate', {candidate_id: candidateId, mapping: fields}); alert('Saved') }
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Smart Upload (Auto-fill)</h1>
    <div className='bg-white rounded-xl p-4 shadow grid md:grid-cols-4 gap-3 items-end'>
      <input className='border p-2 rounded' placeholder='Candidate ID' value={candidateId} onChange={e=>setCandidateId(e.target.value)} />
      <select className='border p-2 rounded' value={docType} onChange={e=>setDocType(e.target.value)}>
        <option value='passport'>Passport</option>
        <option value='emirates_id'>Emirates ID</option>
        <option value='iqama'>Iqama</option>
        <option value='aadhaar'>Aadhaar</option>
        <option value='pan'>PAN</option>
      </select>
      <input type='file' onChange={e=>setFile(e.target.files?.[0]||null)} />
      <button className='bg-black text-white px-3 py-2 rounded' onClick={extract}>Extract</button>
    </div>
    {Object.keys(fields).length>0 && <div className='bg-white rounded-xl p-4 shadow'>
      <div className='font-medium mb-2'>Mapped Fields</div>
      <pre className='text-xs bg-gray-50 p-2 rounded overflow-auto'>{JSON.stringify(fields, null, 2)}</pre>
      <button className='bg-black text-white px-3 py-2 rounded' onClick={save}>Save to Candidate</button>
    </div>}
  </div>
}
