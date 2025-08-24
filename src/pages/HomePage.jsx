import React, { useState } from 'react'
import SideBar from '../components/SideBar'
import ChatContainer from '../components/ChatContainer'
import RightSideBar from '../components/RightSideBar'

const HomePage = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div>
      <div className='border w-full h-screen sm:px-[10%] sm:py-[10%]'>
        <div className={`backdrop-blur-xl border-2 border-gray-600 rounded-2xl overflow-hidden h-full grid ${
          selectedUser && showProfile
            ? 'grid-cols-[1fr_3fr_2fr]' // SideBar, ChatContainer, RightSideBar (profile)
            : 'grid-cols-[1fr_3fr]'    // SideBar and ChatContainer or RightSideBar
        }`}>
          <SideBar selectedUser={selectedUser} setSelectedUser={setSelectedUser} />
          {selectedUser ? (
            <ChatContainer
              selectedUser={selectedUser}
              setSelectedUser={setSelectedUser}
              showProfile={showProfile}
              setShowProfile={setShowProfile}
            />
          ) : (
            <RightSideBar selectedUser={selectedUser} />
          )}
          {selectedUser && showProfile && (
            <RightSideBar
              selectedUser={selectedUser}
              showProfile={showProfile}
              setShowProfile={setShowProfile}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default HomePage
