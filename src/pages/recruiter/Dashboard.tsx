export default function RecruiterDashboard(){
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Recruiter Dashboard</h1>
    <div className='grid md:grid-cols-3 gap-4'>
      <div className='bg-white rounded-xl p-4 shadow'>Open Offers</div>
      <div className='bg-white rounded-xl p-4 shadow'>KYC/BGC Pending</div>
      <div className='bg-white rounded-xl p-4 shadow'>Joining This Week</div>
    </div>
  </div>
}