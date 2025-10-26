import React, {useState} from 'react';
import axios from 'axios';
export default function WorkflowsFullPage(){
  const [planId,setPlanId]=useState('');
  const startPlan = async ()=>{
    const r = await axios.post('/api/onboarding_plans', { org_id:'00000000-0000-0000-0000-000000000000', candidate_id:'00000000-0000-0000-0000-000000000000' });
    alert('Plan started: ' + JSON.stringify(r.data));
  }
  const fetchPlan = async ()=>{
    if(!planId) return alert('Enter plan id'); const r = await axios.get('/api/onboarding_plans/'+planId); alert(JSON.stringify(r.data));
  }
  return (<div className='card'><h3>Workflows</h3><div className='form-row'><button className='button' onClick={startPlan}>Start Demo Plan</button><input placeholder='plan id' value={planId} onChange={e=>setPlanId(e.target.value)}/><button className='button ghost' onClick={fetchPlan}>Fetch Plan</button></div></div>);
}
