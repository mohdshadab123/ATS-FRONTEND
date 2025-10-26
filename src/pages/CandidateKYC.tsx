import React, { useState } from 'react'
import { api } from '../lib/http'
export default function CandidateKYC(){
  const [candidateId,setCid]=useState(''); const [aadhaar,setA]=useState(''); const [pan,setP]=useState('')
  const [otpId,setOtp]=useState(''); const [res,setRes]=useState<any>(null)
  const start = async ()=>{ const r=await api('/auth/otp/start',{method:'POST', body: JSON.stringify({phone:'91XXXXXXXXXX'})}); setOtp(r.otp_id) }
  const verify = async ()=>{ const r = await api('/kyc/verify',{method:'POST', body: JSON.stringify({candidate_id:candidateId, aadhaar, pan, otp_id: otpId})}); setRes(r) }
  return <div style={{background:'#fff', padding:16, borderRadius:12}}>
    <h2>KYC</h2>
    <input placeholder='Candidate ID' value={candidateId} onChange={e=>setCid(e.target.value)} />
    <input placeholder='Aadhaar' value={aadhaar} onChange={e=>setA(e.target.value)} />
    <input placeholder='PAN' value={pan} onChange={e=>setP(e.target.value)} />
    <div><button onClick={start}>Start Aadhaar OTP</button><button onClick={verify}>Verify</button></div>
    {res && <div>Masked Aadhaar: {res.masked_aadhaar || '—'} | Masked PAN: {res.masked_pan || '—'} | Status: {res.status}</div>}
  </div>
}