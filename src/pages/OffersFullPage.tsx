import React, {useState} from 'react';
import axios from 'axios';

export default function OffersFullPage(){
  const [orgId,setOrgId]=useState('00000000-0000-0000-0000-000000000000');
  const [candidateId,setCandidateId]=useState('');
  const [content,setContent]=useState('Dear Candidate, we are pleased to offer you...');
  const createOffer = async ()=>{
    const r = await axios.post('/api/offers', { org_id: orgId, candidate_id: candidateId, content });
    alert('Offer created: ' + JSON.stringify(r.data));
  }
  const sendForSign = async ()=>{
    const filePath = prompt('Enter file path from created offer (file_path)');
    if(!filePath) return;
    const r = await axios.post('/api/docusign/send', { file_path: filePath, signers: [{email:'signer@example.com', name:'Signer', recipientId: '1'}] });
    alert('DocuSign send result: ' + JSON.stringify(r.data));
  }
  return (<div className='card'><h3>Offers</h3><div className='form-row'><input value={orgId} onChange={e=>setOrgId(e.target.value)} /><input value={candidateId} onChange={e=>setCandidateId(e.target.value)} /></div><div><textarea value={content} onChange={e=>setContent(e.target.value)} style={{width:'100%',height:140}}/></div><div style={{marginTop:8}}><button className='button' onClick={createOffer}>Create Offer (PDF)</button><button className='button ghost' onClick={sendForSign}>Send for eSign</button></div></div>);
}
