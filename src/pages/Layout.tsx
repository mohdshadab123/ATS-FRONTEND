import Topbar from '../components/Topbar'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
export default function Layout(){
  return <div className='min-h-screen bg-gray-50'>
    <Topbar />
    <div className='max-w-7xl mx-auto grid grid-cols-[16rem,1fr] gap-6 py-6'>
      <Sidebar />
      <main className='px-2'><Outlet /></main>
    </div>
  </div>
}