import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function CustomFieldsPage(){
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState({org_id:'00000000-0000-0000-0000-000000000000', entity_type:'CANDIDATE', field_key:'', label:'', field_type:'text', required:false});
  const fetch = async ()=>{ const r = await axios.get('/api/custom-fields'); setList(r.data || []); }
  useEffect(()=>{ fetch(); }, []);
  const create = async ()=>{ await axios.post('/api/custom-fields', form); fetch(); alert('Created'); }
  return (
    <div className="card">
      <h3>Custom Field Builder</h3>
      <div className="form-row"><input placeholder="field_key" value={form.field_key} onChange={e=>setForm({...form, field_key:e.target.value})} /><input placeholder="label" value={form.label} onChange={e=>setForm({...form, label:e.target.value})} /></div>
      <div className="form-row"><select value={form.field_type} onChange={e=>setForm({...form, field_type:e.target.value})}><option value="text">Text</option><option value="number">Number</option><option value="date">Date</option></select><label style={{display:'flex',alignItems:'center'}}><input type="checkbox" checked={form.required} onChange={e=>setForm({...form, required:e.target.checked})} /> Required</label></div>
      <button className="button" onClick={create}>Create Field</button>
      <h4 style={{marginTop:12}}>Existing Fields</h4>
      <table className="table"><thead><tr><th>key</th><th>label</th><th>type</th><th>required</th></tr></thead><tbody>{list.map((f:any)=>(<tr key={f.id}><td>{f.field_key}</td><td>{f.label}</td><td>{f.field_type}</td><td>{f.required?'Yes':'No'}</td></tr>))}</tbody></table>
    </div>
  )
}
