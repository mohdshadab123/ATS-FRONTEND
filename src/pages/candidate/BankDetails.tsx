import { useState } from 'react'
import api from '../../lib/api'
export default function BankDetails(){
  const [form,setForm]=useState<any>({})
  const set=(k:string,v:any)=>setForm((s:any)=>({...s,[k]:v}))
  const save=async()=>{ const {data}=await api.post('/bank/accounts', form); alert('Saved. IBAN valid: '+data.iban_valid) }
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Bank Details</h1>
    <div className='bg-white rounded-xl p-4 shadow grid md:grid-cols-3 gap-3'>
      <input className='border p-2 rounded' placeholder='Candidate ID' onChange={e=>set('candidate_id',e.target.value)} />
      <input className='border p-2 rounded' placeholder='Country' onChange={e=>set('country',e.target.value)} />
      <input className='border p-2 rounded' placeholder='Bank Name' onChange={e=>set('bank_name',e.target.value)} />
      <input className='border p-2 rounded' placeholder='Account Number' onChange={e=>set('account_number',e.target.value)} />
      <input className='border p-2 rounded' placeholder='IBAN' onChange={e=>set('iban',e.target.value)} />
      <input className='border p-2 rounded' placeholder='SWIFT/BIC' onChange={e=>set('swift_bic',e.target.value)} />
      <input className='border p-2 rounded' placeholder='IFSC' onChange={e=>set('ifsc',e.target.value)} />
      <button className='bg-black text-white px-3 py-2 rounded' onClick={save}>Save</button>
    </div>
  </div>
}
