import { useState } from 'react'
import api from '../../lib/api'
export default function VisaUpload(){
  const [applicationId,setApplicationId]=useState('')
  const [docType,setDocType]=useState('PASSPORT_COPY')
  const [file,setFile]=useState<File|null>(null)
  const upload=async()=>{ if(!applicationId||!file) return; const fd=new FormData(); fd.append('doc_type',docType); fd.append('file', file); await api.post('/visa/applications/'+applicationId+'/documents', fd); alert('Uploaded') }
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Visa Documents Upload</h1>
    <div className='bg-white rounded-xl p-4 shadow grid md:grid-cols-4 gap-3 items-end'>
      <input className='border p-2 rounded' placeholder='Application ID' value={applicationId} onChange={e=>setApplicationId(e.target.value)} />
      <select className='border p-2 rounded' value={docType} onChange={e=>setDocType(e.target.value)}>
        <option value='PASSPORT_COPY'>Passport Copy</option>
        <option value='PHOTO'>Photo</option>
        <option value='EDUCATION_CERTS'>Education Certificates</option>
        <option value='EMPLOYMENT_LETTERS'>Employment Letters</option>
        <option value='MEDICAL'>Medical</option>
      </select>
      <input type='file' onChange={e=>setFile(e.target.files?.[0]||null)} />
      <button className='bg-black text-white px-3 py-2 rounded' onClick={upload}>Upload</button>
    </div>
  </div>
}
