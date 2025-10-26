export default function AdminDashboard(){
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Admin Dashboard</h1>
    <div className='grid md:grid-cols-3 gap-4'>
      <div className='bg-white rounded-xl p-4 shadow'>Tenants, Users, Roles</div>
      <div className='bg-white rounded-xl p-4 shadow'>System Health (Providers)</div>
      <div className='bg-white rounded-xl p-4 shadow'>Audit Highlights</div>
    </div>
  </div>
}