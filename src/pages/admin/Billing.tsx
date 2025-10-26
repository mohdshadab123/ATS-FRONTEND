import { useState } from 'react'
import api from '../../lib/api'
export default function Billing(){
  const [email,setEmail]=useState('')
  const [name,setName]=useState('')
  const [customerId,setCustomerId]=useState('')
  const [priceId,setPriceId]=useState('')
  const [subId,setSubId]=useState('')
  const createCustomer=async()=>{ const {data}=await api.post('/billing/customer',{email,name}); setCustomerId(data.id) }
  const subscribe=async()=>{ const {data}=await api.post('/billing/subscribe',{customer_id:customerId,price_id:priceId}); setSubId(data.id) }
  const cancel=async()=>{ await api.post('/billing/cancel',{subscription_id:subId}); alert('Cancelled') }
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Billing</h1>
    <div className='bg-white rounded-xl p-4 shadow space-y-3'>
      <div className='grid md:grid-cols-3 gap-3'>
        <input className='border p-2 rounded' placeholder='Customer Email' value={email} onChange={e=>setEmail(e.target.value)} />
        <input className='border p-2 rounded' placeholder='Customer Name' value={name} onChange={e=>setName(e.target.value)} />
        <button className='bg-black text-white px-3 py-2 rounded' onClick={createCustomer}>Create Customer</button>
      </div>
      <div className='grid md:grid-cols-3 gap-3'>
        <input className='border p-2 rounded' placeholder='Customer ID' value={customerId} onChange={e=>setCustomerId(e.target.value)} />
        <input className='border p-2 rounded' placeholder='Price ID' value={priceId} onChange={e=>setPriceId(e.target.value)} />
        <button className='bg-black text-white px-3 py-2 rounded' onClick={subscribe}>Subscribe</button>
      </div>
      <div className='grid md:grid-cols-3 gap-3'>
        <input className='border p-2 rounded' placeholder='Subscription ID' value={subId} onChange={e=>setSubId(e.target.value)} />
        <button className='bg-red-600 text-white px-3 py-2 rounded' onClick={cancel}>Cancel Subscription</button>
      </div>
    </div>
  </div>
}