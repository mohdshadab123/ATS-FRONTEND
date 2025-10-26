import React from 'react';

interface OTPModalProps {
  isOpen?: boolean; // Optional, default to true if not provided
  phone?: string;
  offerId?: string;
  onClose: () => void;
}

const OTPModal: React.FC<OTPModalProps> = ({ isOpen = true, phone, offerId, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded shadow-lg w-80 max-w-full">
        <h2 className="text-lg font-bold mb-4">OTP Verification</h2>
        <p className="mb-4">
          Enter the OTP sent to {phone} for offer ID {offerId}.
        </p>
        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full px-3 py-2 border rounded mb-4"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Verify
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTPModal;
