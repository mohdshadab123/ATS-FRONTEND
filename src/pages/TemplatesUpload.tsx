import React, { useEffect, useState } from 'react'
export default function TemplatesUpload(){
  const [file,setFile]=useState<File|null>(null)
  const upload = async ()=>{
    if(!file) return
    const form = new FormData(); form.append('template', file)
    const res = await fetch('/api/templates/upload',{method:'POST', body: form})
    alert(res.ok ? 'Uploaded' : 'Failed')
  }
  return <div style={{background:'#fff', padding:16, borderRadius:12}}>
    <h2>Offer Templates</h2>
    <input type='file' onChange={e=>setFile(e.target.files?.[0]||null)} />
    <button onClick={upload}>Upload</button>
  </div>
}