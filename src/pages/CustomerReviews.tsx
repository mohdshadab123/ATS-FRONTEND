import React, { useEffect, useState } from 'react'
import { api } from '../lib/http'
export default function CustomerReviews(){
  const [list,setList]=useState<any[]>([])
  useEffect(()=>{ (async()=>{ const r=await api('/customer/bgc-pending'); setList(r) })() },[])
  const approve = async (id:string)=>{ await api(`/customer/bgc/${id}/approve`,{method:'POST'}); alert('Approved') }
  return <div style={{background:'#fff', padding:16, borderRadius:12}}>
    <h2>Customer Approvals</h2>
    {list.map((r:any)=>(<div key={r.id} style={{display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #eee'}}>
      <span>{r.candidate_id}</span><button onClick={()=>approve(r.id)}>Approve BGC</button>
    </div>))}
  </div>
}