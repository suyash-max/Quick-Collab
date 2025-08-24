import React from 'react'
import assets from '../assets/assets'

const RightSideBar = ({ selectedUser, showProfile, setShowProfile }) => {
  if (selectedUser && showProfile) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-black bg-opacity-40">
        <button
          className="self-end mr-4 mt-4 px-2 py-1 bg-red-600 text-white rounded"
          onClick={() => setShowProfile(false)}
        >
          Close
        </button>
        <img
          src={selectedUser.image || assets.profile_martin}
          alt="Profile"
          className="w-32 h-32 rounded-full mb-6 object-cover"
        />
        <p className="text-2xl font-bold text-white mb-2">{selectedUser.name}</p>
        <p className="text-lg text-gray-300 mb-2">{selectedUser.email}</p>
        {/* Add more user details here if available */}
      </div>
    )
  }

  if (!selectedUser) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <img src={assets.logo_icon} alt="Logo" className="w-32 mb-6" />
        <p className="text-xl font-semibold text-white">Chat anywhere anytime</p>
      </div>
    )
  }

  return null
}

export default RightSideBar
