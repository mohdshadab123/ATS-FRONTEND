import { useEffect, useState } from 'react'
import api from '../../lib/api'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AnalyticsTrends(){
  const [rows,setRows]=useState<any[]>([])
  const [days,setDays]=useState(90)
  const load=async()=>{ const {data}=await api.get('/reports/snapshots?days='+days); setRows(data) }
  useEffect(()=>{ load() },[days])
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Analytics – Trends</h1>
    <div className='bg-white rounded-xl p-4 shadow flex gap-2 items-center'>
      <label className='text-sm opacity-70'>Days</label>
      <select className='border p-2 rounded' value={days} onChange={e=>setDays(parseInt(e.target.value))}>
        {[30,90,180,365].map(d=>(<option key={d} value={d}>{d}</option>))}
      </select>
      <button className='bg-black text-white px-3 py-2 rounded' onClick={load}>Refresh</button>
    </div>
    <div className='bg-white rounded-xl p-4 shadow'>
      <ResponsiveContainer width='100%' height={320}>
        <LineChart data={rows}>
          <CartesianGrid strokeDasharray='3 3' />
          <XAxis dataKey='day' />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type='monotone' dataKey='hires' />
          <Line type='monotone' dataKey='pipeline' />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
}
