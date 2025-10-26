import { useState } from 'react'
import api from '../../lib/api'

type Step = { id: string; name: string; role: string }
export default function WorkflowBuilder(){
  const [name,setName]=useState('')
  const [entity,setEntity]=useState('offer')
  const [steps,setSteps]=useState<Step[]>([{id:'s1',name:'Customer Review',role:'customer'},{id:'s2',name:'Manager Approval',role:'manager'}])
  const onDragStart=(e: any, idx:number)=> e.dataTransfer.setData('text/plain', String(idx))
  const onDrop=(e:any, idx:number)=>{ const from = Number(e.dataTransfer.getData('text/plain')); if(isNaN(from)) return; const arr=[...steps]; const [m]=arr.splice(from,1); arr.splice(idx,0,m); setSteps(arr) }
  const save=async()=>{ const body={name, entity, definition:{steps}}; await api.post('/workflows', body); alert('Workflow saved') }
  const add=()=> setSteps(s=>[...s,{id:`s${s.length+1}`, name:'New Step', role:'recruiter'}])
  const validate=()=> steps.every(s=>s.id && s.name && s.role)
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Workflow Builder</h1>
    <div className='bg-white rounded-xl p-4 shadow space-y-3'>
      <div className='grid md:grid-cols-3 gap-3'>
        <input className='border p-2 rounded' placeholder='Workflow Name' value={name} onChange={e=>setName(e.target.value)} />
        <select className='border p-2 rounded' value={entity} onChange={e=>setEntity(e.target.value)}>
          <option value='offer'>Offer</option><option value='candidate'>Candidate</option><option value='document'>Document</option><option value='kyc'>KYC</option><option value='bgc'>BGC</option>
        </select>
        <button className='bg-black text-white px-3 py-2 rounded' onClick={add}>Add Step</button>
      </div>
      <div className='grid gap-2'>
        {steps.map((s,idx)=>(
          <div key={s.id} draggable onDragStart={(e)=>onDragStart(e,idx)} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>onDrop(e,idx)} className='bg-gray-50 border rounded p-3 flex gap-2 items-center'>
            <span className='text-xs opacity-60 w-12'>{s.id}</span>
            <input className='border p-2 rounded flex-1' value={s.name} onChange={e=>setSteps(v=>v.map((x,i)=>i===idx?{...x,name:e.target.value}:x))} />
            <select className='border p-2 rounded' value={s.role} onChange={e=>setSteps(v=>v.map((x,i)=>i===idx?{...x,role:e.target.value}:x))}>
              <option value='customer'>Customer</option><option value='manager'>Manager</option><option value='recruiter'>Recruiter</option><option value='admin'>Admin</option>
            </select>
          </div>
        ))}
      </div>
      <div className='flex gap-2'>
        <button className='bg-black text-white px-3 py-2 rounded disabled:opacity-50' disabled={!validate()} onClick={save}>Save Workflow</button>
        {!validate() && <span className='text-red-600 text-sm'>Fix validation: each step needs id, name, role</span>}
      </div>
    </div>
  </div>
}