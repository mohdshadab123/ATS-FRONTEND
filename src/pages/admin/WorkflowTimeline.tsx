import { useState } from 'react'
import api from '../../lib/api'

export default function WorkflowTimeline(){
  const [instanceId,setInstanceId]=useState('')
  const [data,setData]=useState<any>(null)
  const load=async()=>{ const {data}=await api.get('/workflow-instances/'+instanceId+'/timeline'); setData(data) }
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Workflow Timeline</h1>
    <div className='bg-white rounded-xl p-4 shadow flex gap-2 items-end'>
      <input className='border p-2 rounded flex-1' placeholder='Instance ID' value={instanceId} onChange={e=>setInstanceId(e.target.value)} />
      <button className='bg-black text-white px-3 py-2 rounded' onClick={load}>Load</button>
    </div>
    {data && <div className='bg-white rounded-xl p-4 shadow'>
      <div className='text-sm opacity-70 mb-3'>Entity: {data.instance.entity_id} | State: <b>{data.instance.state}</b></div>
      <ol className='relative border-s border-gray-200 ms-3'>
        {data.approvals.map((a:any,idx:number)=>(
          <li key={idx} className='mb-8 ms-6'>
            <span className='absolute -start-3 flex items-center justify-center w-6 h-6 bg-gray-200 rounded-full ring-8 ring-white'></span>
            <h3 className='font-medium'>{a.step} &middot; {a.assigned_role || '—'}</h3>
            <p className='text-sm opacity-70'>{a.status} {a.acted_at ? `at ${a.acted_at}`:''}</p>
            {a.comment && <p className='text-sm mt-1'>{a.comment}</p>}
          </li>
        ))}
      </ol>
    </div>}
  </div>
}