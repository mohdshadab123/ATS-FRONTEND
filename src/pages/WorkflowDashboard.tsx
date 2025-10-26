import React, { useState } from 'react';
import axios from 'axios';

export default function WorkflowDashboard(){
  const [wfId, setWfId] = useState('');
  const start = async ()=>{
    const r = await axios.post('/api/workflows/start', { plan_id: null, candidate_id: null, steps: [] });
    alert('Started workflow ' + r.data.workflow_id);
  }
  const fetch = async ()=>{
    if(!wfId) { alert('Enter Workflow ID'); return; }
    const r = await axios.get('/api/workflows/'+wfId);
    alert(JSON.stringify(r.data,null,2));
  }
  return (
    <div>
      <h2>Workflows</h2>
      <button onClick={start}>Start Demo Workflow</button>
      <div style={{marginTop:12}}>
        <input placeholder="workflow id" value={wfId} onChange={e=>setWfId(e.target.value)} />
        <button onClick={fetch}>Fetch</button>
      </div>
    </div>
  )
}
