import React, { useEffect, useState } from 'react';
import axios from 'axios';
let RechartsAvailable = false;
try{ RechartsAvailable = !!require('recharts'); }catch(e){ RechartsAvailable = false; }

export default function AnalyticsPage(){
  const [summary, setSummary] = useState<any>(null);
  useEffect(()=>{ axios.get('/api/metrics/summary').then(r=> setSummary(r.data)); }, []);
  if(!summary) return <div>Loading...</div>;
  const data = Object.entries(summary.candidate_status || {}).map(([k,v])=> ({name:k, value:v}));
  return (
    <div className="card">
      <h3>Analytics Dashboard</h3>
      <div className="kpi">
        <div className="item"><div style={{fontSize:20,fontWeight:700}}>{summary.people}</div><div className="small">People</div></div>
        <div className="item"><div style={{fontSize:20,fontWeight:700}}>{summary.candidates}</div><div className="small">Candidates</div></div>
        <div className="item"><div style={{fontSize:20,fontWeight:700}}>{summary.offers}</div><div className="small">Offers</div></div>
        <div className="item"><div style={{fontSize:20,fontWeight:700}}>{summary.plans_in_progress}</div><div className="small">Plans In Progress</div></div>
      </div>
      <h4>Candidate Status</h4>
      {RechartsAvailable ? (
        (()=>{ const {BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer} = require('recharts'); return (<div style={{height:300}}><ResponsiveContainer><BarChart data={data}><XAxis dataKey='name' /><YAxis /><Tooltip /><Bar dataKey='value' /></BarChart></ResponsiveContainer></div>); })()
      ) : (
        <table className="table"><thead><tr><th>Status</th><th>Count</th></tr></thead><tbody>{Object.entries(summary.candidate_status || {}).map(([k,v])=>(<tr key={k}><td>{k}</td><td>{v}</td></tr>))}</tbody></table>
      )}
    </div>
  )
}
