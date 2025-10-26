import { useEffect, useState } from 'react'
import api from '../../lib/api'
export default function BillingOverview(){
  const [customerId,setCustomerId]=useState('')
  const [subs,setSubs]=useState<any[]>([])
  const [invoices,setInvoices]=useState<any[]>([])
  const load=async()=>{
    const qs = customerId ? '?customer_id='+customerId : ''
    const a = await api.get('/billing/subscriptions'+qs); const b = await api.get('/billing/invoices'+qs)
    setSubs(a.data); setInvoices(b.data)
  }
  useEffect(()=>{ load() },[])
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Billing Overview</h1>
    <div className='bg-white rounded-xl p-4 shadow flex gap-2 items-end'>
      <input className='border p-2 rounded' placeholder='Stripe Customer ID' value={customerId} onChange={e=>setCustomerId(e.target.value)} />
      <button className='bg-black text-white px-3 py-2 rounded' onClick={load}>Load</button>
    </div>
    <div className='grid md:grid-cols-2 gap-4'>
      <div className='bg-white rounded-xl shadow overflow-auto'>
        <div className='p-3 font-medium border-b'>Active Subscriptions</div>
        <table className='min-w-full text-sm'><thead><tr className='bg-gray-50 text-left'><th className='p-2'>ID</th><th className='p-2'>Status</th><th className='p-2'>Customer</th></tr></thead>
        <tbody>{subs.map(s=>(<tr key={s.id} className='border-t'><td className='p-2'>{s.id}</td><td className='p-2'>{s.status}</td><td className='p-2'>{s.customer}</td></tr>))}</tbody></table>
      </div>
      <div className='bg-white rounded-xl shadow overflow-auto'>
        <div className='p-3 font-medium border-b'>Invoices</div>
        <table className='min-w-full text-sm'><thead><tr className='bg-gray-50 text-left'><th className='p-2'>ID</th><th className='p-2'>Status</th><th className='p-2'>Amount</th><th className='p-2'>Link</th></tr></thead>
        <tbody>{invoices.map(i=>(<tr key={i.id} className='border-t'><td className='p-2'>{i.id}</td><td className='p-2'>{i.status}</td><td className='p-2'>{(i.amount_due||0)/100}</td><td className='p-2'>{i.hosted_invoice_url ? <a className='text-blue-600' href={i.hosted_invoice_url} target='_blank'>Open</a> : '—'}</td></tr>))}</tbody></table>
      </div>
    </div>
  </div>
}