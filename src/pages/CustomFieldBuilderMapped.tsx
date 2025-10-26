import React, {useState, useEffect} from 'react';
import axios from 'axios';
export default function CustomFieldBuilderMapped(){
  const [fields,setFields]=useState([]);
  const [formJson,setFormJson]=useState({sections:[]});
  useEffect(()=>{ axios.get('/api/custom_fields').then(r=> setFields(r.data || [])); }, []);
  const mapFields = ()=>{
    // Map custom fields for CANDIDATE into a formDef
    const candidate = fields.filter((f:any)=> f.entity_type === 'CANDIDATE');
    const section = { key:'custom', title:'Custom Fields', fields: candidate.map((c:any)=> ({key:c.field_key,label:c.label,type:c.field_type || 'text'})) };
    setFormJson({ sections: [section] });
  }
  return (<div className='card'><h3>Custom Field Builder - Mapped</h3><button className='button' onClick={mapFields}>Map to Form</button><pre>{JSON.stringify(formJson,null,2)}</pre></div>);
}
