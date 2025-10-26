import { useEffect, useState } from 'react'
import api from '../../lib/api'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'

export default function Analytics(){
  const [kpi,setKpi]=useState<any>({}); const [recruiter,setRecruiter]=useState(''); const [location,setLocation]=useState(''); const [skill,setSkill]=useState('')
  useEffect(()=>{ load() },[]); const load = async ()=>{ try{ const q = new URLSearchParams(); if(recruiter) q.set('recruiter_id', recruiter); if(location) q.set('location', location); if(skill) q.set('skill', skill); const {data}=await api.get('/reports/summary?'+q.toString()); setKpi(data) }catch(e){console.warn(e)} }
  const series = [
    {name:'Hires', value: kpi.hires_count || 0},
    {name:'Pipeline', value: kpi.pipeline_count || 0},
  ]
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Analytics</h1>
    <div className='bg-white rounded-xl p-4 shadow flex gap-2 items-end'><input className='border p-2 rounded' placeholder='Recruiter ID' value={recruiter} onChange={e=>setRecruiter(e.target.value)} /><input className='border p-2 rounded' placeholder='Location' value={location} onChange={e=>setLocation(e.target.value)} /><input className='border p-2 rounded' placeholder='Skill' value={skill} onChange={e=>setSkill(e.target.value)} /><button className='bg-black text-white px-3 py-2 rounded' onClick={load}>Apply</button><a className='text-blue-600' href='/api/reports/summary.csv' target='_blank'>Export CSV</a></div><div className='grid md:grid-cols-2 gap-4'>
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