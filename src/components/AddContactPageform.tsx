import React, { useState } from "react";
import {
  UserIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export default function ContactPageForm({ open, onClose }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    title: "",
    email: "",
    phone: "",
    facebook: "",
    twitter: "",
    linkedin: "",
    xing: "",
    stage: "Lead",
    locality: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    fullAddress: "",
  });

  const [states] = useState(["California", "Texas", "New York", "Florida"]);
  const [countries] = useState(["United States", "India", "Canada", "Germany"]);
  const [stateSearch, setStateSearch] = useState("");
  const [countrySearch, setCountrySearch] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted contact:", formData);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      <div className="bg-white w-full sm:w-[600px] h-full overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Add Contact</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <h3 className="text-md font-semibold border-b pb-2 flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-gray-500" />
              Contact Details
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                First Name<span className="text-red-500">*</span>
              </label>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Ryan"
                required
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* Last Name */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Last Name
              </label>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Cooper"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* Company */}
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Company<span className="text-red-500">*</span>
              </label>
              <div className="flex items-center border rounded-md p-2">
                <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 mr-2" />
                <input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Search by Company Name or ID"
                  className="flex-1 outline-none"
                  required
                />
                <button
                  type="button"
                  className="text-blue-600 font-bold text-xl px-2"
                  tabIndex={-1}
                >
                  +
                </button>
              </div>
            </div>
            {/* Title */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Title
              </label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="HR Manager"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ryan@abc.com"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-400 mt-1">
                Used To Check/Merge Duplicates
              </p>
            </div>
            {/* Phone */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1-202-555-0194"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* Facebook */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Facebook Profile URL
              </label>
              <input
                name="facebook"
                value={formData.facebook}
                onChange={handleChange}
                placeholder="www.facebook.com/ryancooper"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* Twitter */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Twitter Profile URL
              </label>
              <input
                name="twitter"
                value={formData.twitter}
                onChange={handleChange}
                placeholder="www.twitter.com/ryancooper"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* LinkedIn */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                LinkedIn Profile URL
              </label>
              <input
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                placeholder="www.linkedin.com/ryancooper"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-400 mt-1">
                Used To Check/Merge Duplicates
              </p>
            </div>
            {/* Xing */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Xing Profile URL
              </label>
              <input
                name="xing"
                value={formData.xing}
                onChange={handleChange}
                placeholder="www.xing.com/ryancooper"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-400 mt-1">
                Used To Check/Merge Duplicates
              </p>
            </div>
            {/* Stage */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Stage
              </label>
              <select
                name="stage"
                value={formData.stage}
                onChange={handleChange}
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              >
                <option value="Lead">Lead</option>
                <option value="Prospect">Prospect</option>
                <option value="Client">Client</option>
              </select>
            </div>
            {/* Locality */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Locality
              </label>
              <input
                name="locality"
                value={formData.locality}
                onChange={handleChange}
                placeholder="Search or Enter Locality"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* City */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                City
              </label>
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Search or Enter City"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* State */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                State
              </label>
              <div className="relative">
                <input
                  name="state"
                  value={stateSearch || formData.state}
                  onChange={(e) => setStateSearch(e.target.value)}
                  placeholder="Search or Enter State"
                  className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
                />
                {stateSearch && (
                  <div className="absolute bg-white border mt-1 rounded-md shadow-lg w-full max-h-32 overflow-y-auto z-10">
                    {states
                      .filter((s) =>
                        s.toLowerCase().includes(stateSearch.toLowerCase())
                      )
                      .map((s) => (
                        <div
                          key={s}
                          className="px-3 py-1 hover:bg-blue-100 cursor-pointer"
                          onClick={() => {
                            setFormData({ ...formData, state: s });
                            setStateSearch("");
                          }}
                        >
                          {s}
                        </div>
                      ))}
                    {states.filter((s) =>
                      s.toLowerCase().includes(stateSearch.toLowerCase())
                    ).length === 0 && (
                      <div className="px-3 py-1 text-gray-500">
                        No Results Found
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            {/* Country */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Country
              </label>
              <div className="relative">
                <input
                  name="country"
                  value={countrySearch || formData.country}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Search or Enter Country"
                  className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
                />
                {countrySearch && (
                  <div className="absolute bg-white border mt-1 rounded-md shadow-lg w-full max-h-32 overflow-y-auto z-10">
                    {countries
                      .filter((c) =>
                        c.toLowerCase().includes(countrySearch.toLowerCase())
                      )
                      .map((c) => (
                        <div
                          key={c}
                          className="px-3 py-1 hover:bg-blue-100 cursor-pointer"
                          onClick={() => {
                            setFormData({ ...formData, country: c });
                            setCountrySearch("");
                          }}
                        >
                          {c}
                        </div>
                      ))}
                    {countries.filter((c) =>
                      c.toLowerCase().includes(countrySearch.toLowerCase())
                    ).length === 0 && (
                      <div className="px-3 py-1 text-gray-500">
                        No Results Found
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            {/* Postal Code */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Postal Code
              </label>
              <input
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                placeholder="Search or Enter Postal Code"
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* Full Address */}
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Full Address
              </label>
              <textarea
                name="fullAddress"
                value={formData.fullAddress}
                onChange={handleChange}
                placeholder="Street Address"
                rows={3}
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          {/* Footer Buttons */}
          <div className="flex justify-end gap-3 mt-6 border-t pt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-100"
            >
              Close
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}