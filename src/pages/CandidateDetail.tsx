import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import ProgressTimeline from '../components/ProgressTimeline';

export default function CandidateDetail(){
  const { id } = useParams();
  const steps = [
    { label: 'Application Submitted', completed: true },
    { label: 'KYC In Progress', completed: !!person?.kyc_status },
    { label: 'Offer Sent', completed: !!person?.offer_sent },
  ];

  const [person, setPerson] = useState<any>(null);
  useEffect(()=>{ if(id) axios.get('/api/people/'+id).then(r=> setPerson(r.data)); }, [id]);
  if(!person) return <div>Loading...</div>;
  return (
    <div>
      <h2>{person.first_name} {person.last_name}</h2>
      <div><strong>Email:</strong> {person.personal_email}</div>
      <div><strong>Phone:</strong> {person.phone_primary}</div>
      <div style={{marginTop:12}}><Link to="/">Back to list</Link></div>
          <ProgressTimeline steps={steps} />
      </div>
  )
}
