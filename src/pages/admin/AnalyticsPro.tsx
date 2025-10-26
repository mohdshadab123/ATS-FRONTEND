import { useEffect, useState } from 'react'
import api from '../../lib/api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AnalyticsPro(){
  const [kpi,setKpi]=useState<any>({})
  const [lookups,setLookups]=useState<any>({recruiters:[], locations:[], skills:[]})
  const [range,setRange]=useState('30d')
  const [recruiter,setRecruiter]=useState('')
  const [location,setLocation]=useState('')
  const [skill,setSkill]=useState('')
  const load=async()=>{
    const q = new URLSearchParams({period: range}); if(recruiter) q.set('recruiter_id', recruiter); if(location) q.set('location', location); if(skill) q.set('skill', skill)
    const {data}=await api.get('/reports/summary?'+q.toString()); setKpi(data)
  }
  const loadLookups=async()=>{ const {data}=await api.get('/reports/lookups'); setLookups(data) }
  useEffect(()=>{ loadLookups() },[])
  useEffect(()=>{ load() },[range])
  const series=[{name:'Hires',value:kpi.hires_count||0},{name:'Pipeline',value:kpi.pipeline_count||0}]
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Analytics (Multi-tenant)</h1>
    <div className='bg-white rounded-xl p-4 shadow grid md:grid-cols-5 gap-3 items-end'>
      <div>
        <div className='text-xs uppercase opacity-60 mb-1'>Range</div>
        <div className='flex gap-2'>
          {['7d','30d','90d'].map(r=> <button key={r} onClick={()=>setRange(r)} className={'px-3 py-2 rounded border '+(range===r?'bg-black text-white':'bg-white')}>{r}</button>)}
        </div>
      </div>
      <div>
        <div className='text-xs uppercase opacity-60 mb-1'>Recruiter</div>
        <select className='border p-2 rounded w-full' value={recruiter} onChange={e=>setRecruiter(e.target.value)}>
          <option value=''>All</option>
          {lookups.recruiters.map((r:string)=>(<option key={r} value={r}>{r}</option>))}
        </select>
      </div>
      <div>
        <div className='text-xs uppercase opacity-60 mb-1'>Location</div>
        <select className='border p-2 rounded w-full' value={location} onChange={e=>setLocation(e.target.value)}>
          <option value=''>All</option>
          {lookups.locations.map((l:string)=>(<option key={l} value={l}>{l}</option>))}
        </select>
      </div>
      <div>
        <div className='text-xs uppercase opacity-60 mb-1'>Skill</div>
        <select className='border p-2 rounded w-full' value={skill} onChange={e=>setSkill(e.target.value)}>
          <option value=''>All</option>
          {lookups.skills.map((s:string)=>(<option key={s} value={s}>{s}</option>))}
        </select>
      </div>
      <div className='flex gap-2'>
        <button className='bg-black text-white px-3 py-2 rounded' onClick={load}>Apply</button>
        <a className='text-blue-600 px-3 py-2' href={'/api/reports/summary.csv?period='+range} target='_blank'>Export CSV</a>
      </div>
    </div>
    <div className='grid md:grid-cols-2 gap-4'>
      <div className='bg-white rounded-xl p-4 shadow'>
        <h3 className='font-medium mb-2'>Hires vs Pipeline</h3>
        <ResponsiveContainer width='100%' height={280}>
          <BarChart data={series}><CartesianGrid strokeDasharray='3 3'/><XAxis dataKey='name'/><YAxis/><Tooltip/><Legend/><Bar dataKey='value' /></BarChart>
        </ResponsiveContainer>
      </div>
      <div className='bg-white rounded-xl p-4 shadow'>
        <h3 className='font-medium mb-2'>Pass Rates</h3>
        <div className='text-sm space-y-1'>
          <div>KYC Pass Rate: <b>{Math.round((kpi.kyc_pass_rate||0)*100)}%</b></div>
          <div>BGC Pass Rate: <b>{Math.round((kpi.bgc_pass_rate||0)*100)}%</b></div>
          <div>Offer Acceptance: <b>{Math.round((kpi.offer_accept_rate||0)*100)}%</b></div>
        </div>
      </div>
    </div>
  </div>
}
