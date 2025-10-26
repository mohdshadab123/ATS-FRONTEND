import { useState } from 'react'
export default function CandidateForm(){
  const [form,setForm]=useState<any>({})
  const upd=(k:string,v:any)=>setForm((s:any)=>({...s,[k]:v}))
  return <div className='bg-white rounded-xl p-6 shadow space-y-4'>
    <h2 className='text-lg font-semibold'>Candidate Profile</h2>
    <div className='grid md:grid-cols-2 gap-4'>
      <input className='border p-2 rounded' placeholder='First Name' onChange={e=>upd('first_name',e.target.value)}/>
      <input className='border p-2 rounded' placeholder='Last Name' onChange={e=>upd('last_name',e.target.value)}/>
      <input className='border p-2 rounded' placeholder='Email' onChange={e=>upd('email',e.target.value)}/>
      <input className='border p-2 rounded' placeholder='Phone' onChange={e=>upd('phone',e.target.value)}/>
      <input className='border p-2 rounded' placeholder='PAN'/>
      <input className='border p-2 rounded' placeholder='Aadhaar'/>
      <input className='border p-2 rounded' placeholder='Passport No.'/>
      <input className='border p-2 rounded' placeholder='DOB' type='date'/>
      <input className='border p-2 rounded' placeholder='Years of Experience' type='number'/>
      <input className='border p-2 rounded' placeholder='Primary Skill'/>
      <input className='border p-2 rounded' placeholder='Current CTC (LPA)' type='number'/>
      <input className='border p-2 rounded' placeholder='Expected CTC (LPA)' type='number'/>
    </div>
    <div>
      <h3 className='font-medium'>Education</h3>
      <textarea className='border p-2 rounded w-full' rows={3} placeholder='Education history...'/>
    </div>
    <div>
      <h3 className='font-medium'>Work History</h3>
      <textarea className='border p-2 rounded w-full' rows={3} placeholder='Company, role, duration...'/>
    </div>
    <div className='grid md:grid-cols-3 gap-4'>
      <input className='border p-2 rounded' placeholder='Notice Period (days)' type='number'/>
      <input className='border p-2 rounded' placeholder='Preferred Joining Date' type='date'/>
      <input className='border p-2 rounded' placeholder='Location Preference'/>
    </div>
    <button className='bg-black text-white px-4 py-2 rounded'>Save Profile</button>
  </div>
}