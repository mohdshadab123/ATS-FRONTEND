import { Link } from 'react-router-dom'
export default function CandidateDashboard(){
  return <div className='space-y-4'>
    <h1 className='text-xl font-semibold'>Candidate Portal</h1>
    <div className='grid md:grid-cols-2 gap-4'>
      <div className='bg-white rounded-xl p-4 shadow'><h3 className='font-medium'>Offer Acceptance</h3><p className='text-sm opacity-70'>Accept your offer with OTP</p><Link className='text-blue-600' to='/candidate/offer'>Open</Link></div>
      <div className='bg-white rounded-xl p-4 shadow'><h3 className='font-medium'>Smart Upload</h3><p className='text-sm opacity-70'>Scan documents & auto-fill</p><a className='text-blue-600' href='/candidate/smart-upload'>Open</a></div>
      <div className='bg-white rounded-xl p-4 shadow'><h3 className='font-medium'>KYC</h3><p className='text-sm opacity-70'>Aadhaar/PAN verification (India)</p><Link className='text-blue-600' to='/candidate/kyc'>Open</Link></div>
      <div className='bg-white rounded-xl p-4 shadow'><h3 className='font-medium'>Visa Documents</h3><p className='text-sm opacity-70'>Upload visa-related documents</p><a className='text-blue-600' href='/candidate/visa-upload'>Open</a></div>
      <div className='bg-white rounded-xl p-4 shadow'><h3 className='font-medium'>Documents</h3><p className='text-sm opacity-70'>Upload all required docs</p><Link className='text-blue-600' to='/candidate/documents'>Open</Link></div>
      <div className='bg-white rounded-xl p-4 shadow'><h3 className='font-medium'>Joining Details</h3><p className='text-sm opacity-70'>Provide joining information</p><a className='text-blue-600'>Open</a></div>
      <div className='bg-white rounded-xl p-4 shadow'><h3 className='font-medium'>KYC (International)</h3><p className='text-sm opacity-70'>UAE, Saudi, UK, EU, US IDs</p><a className='text-blue-600' href='/candidate/kyc-intl'>Open</a></div>
    </div>
  </div>
}