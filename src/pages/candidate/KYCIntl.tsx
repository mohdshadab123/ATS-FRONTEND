import { useState } from 'react'
import api from '../../lib/api'
export default function KYCIntl(){
  const [country,setCountry]=useState('UAE')
  const [docType,setDocType]=useState('EMIRATES_ID')
  const [value,setValue]=useState('')
  const [candidateId,setCandidateId]=useState('')
  const submit=async()=>{ const {data}=await api.post('/kyc/verify/intl',{candidate_id:candidateId,country,doc_type:docType,value}); alert('Status: '+data.status+' Masked: '+data.masked) }
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>KYC (International)</h1>
    <div className='bg-white rounded-xl p-4 shadow grid md:grid-cols-4 gap-3 items-end'>
      <select className='border p-2 rounded' value={country} onChange={e=>setCountry(e.target.value)}>
        {['UAE','SA','UK','EU','US'].map(c=> <option key={c} value={c}>{c}</option>)}
      </select>
      <select className='border p-2 rounded' value={docType} onChange={e=>setDocType(e.target.value)}>
        {country==='UAE' && <>
          <option value='EMIRATES_ID'>EMIRATES_ID</option><option value='PASSPORT'>PASSPORT</option></>}
        {country==='SA' && <>
          <option value='IQAMA'>IQAMA</option><option value='NATIONAL_ID'>NATIONAL_ID</option><option value='PASSPORT'>PASSPORT</option></>}
        {country==='UK' && <>
          <option value='NIN'>NIN</option><option value='PASSPORT'>PASSPORT</option></>}
        {country==='EU' && <>
          <option value='EIDAS_ID'>EIDAS_ID</option><option value='PASSPORT'>PASSPORT</option></>}
        {country==='US' && <>
          <option value='SSN'>SSN</option><option value='PASSPORT'>PASSPORT</option></>}
      </select>
      <input className='border p-2 rounded' placeholder='Candidate ID' value={candidateId} onChange={e=>setCandidateId(e.target.value)} />
      <input className='border p-2 rounded' placeholder='Document Number' value={value} onChange={e=>setValue(e.target.value)} />
      <button className='bg-black text-white px-3 py-2 rounded' onClick={submit}>Verify</button>
    </div>
  </div>
}
