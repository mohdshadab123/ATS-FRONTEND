// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { Link } from 'react-router-dom';

// export default function CandidatesPage(){
//   const [list, setList] = useState<any[]>([]);
//   useEffect(()=>{ axios.get('/api/people').then(r=> setList(r.data || [])); }, []);
//   return (
//     <div>
//       <h2>Candidates</h2>
//       <Link to="/onboard/new">+ New Onboarding</Link>
//       <ul>
//         {list.map(p=> <li key={p.id}><Link to={'/candidates/'+p.id}>{p.first_name} {p.last_name}</Link></li>)}
//       </ul>
//     </div>
//   )
// }


import React, { useState } from 'react';
import OTPModal from '../components/OTPModal'; // <-- correct path

export default function CandidateOffer() {
  const [isOtpOpen, setIsOtpOpen] = useState(false);

  const handleOpenOtp = () => setIsOtpOpen(true);
  const handleCloseOtp = () => setIsOtpOpen(false);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Candidate Offer Page</h1>

      <p className="mb-6">
        Here you can manage candidate offers and trigger OTP verification.
      </p>

      <button
        onClick={handleOpenOtp}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Open OTP Modal
      </button>

      <OTPModal isOpen={isOtpOpen} onClose={handleCloseOtp} />
    </div>
  );
}
