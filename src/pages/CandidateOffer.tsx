import React, { useState } from 'react';
import OTPModal from '../components/OTPModal'; // ✅ Correct path

export default function CandidateOffer() {
  const [offerId, setOfferId] = useState('');
  const [phone, setPhone] = useState('');
  const [show, setShow] = useState(false);

  return (
    <div style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
      <h2 className="text-xl font-bold mb-4">Offer Acceptance</h2>

      <input
        placeholder="Offer ID"
        value={offerId}
        onChange={e => setOfferId(e.target.value)}
        className="w-full px-3 py-2 border rounded mb-2"
      />
      <input
        placeholder="Mobile"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        className="w-full px-3 py-2 border rounded mb-4"
      />

      <button
        onClick={() => setShow(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Accept with OTP
      </button>

      {show && <OTPModal phone={phone} offerId={offerId} onClose={() => setShow(false)} />}
    </div>
  );
}
