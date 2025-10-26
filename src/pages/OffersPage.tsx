import React, { useState } from 'react';
import axios from 'axios';

export default function OffersPage(){
  const [orgId, setOrgId] = useState('00000000-0000-0000-0000-000000000000');
  const [candidateId, setCandidateId] = useState('');
  const [content, setContent] = useState('Dear Candidate, your offer...');
  const createOffer = async ()=>{
    const r = await axios.post('/api/offers', { org_id: orgId, candidate_id: candidateId, content });
    alert('Offer created: ' + r.data.offer_id); window.open('/storage/' + r.data.path.split('/').pop(), '_blank');
  }
  return (
    <div>
      <h2>Offer Letters</h2>
      <div><label>org_id</label><input value={orgId} onChange={e=>setOrgId(e.target.value)} /></div>
      <div><label>candidate_id</label><input value={candidateId} onChange={e=>setCandidateId(e.target.value)} /></div>
      <div><label>content</label><textarea value={content} onChange={e=>setContent(e.target.value)} /></div>
      <button onClick={createOffer}>Create Offer</button>
    </div>
  )
}
