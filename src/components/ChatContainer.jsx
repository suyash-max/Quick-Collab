import React, { useEffect } from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import { useRef } from 'react'
import { formatMessageTime } from '../lib/Utils'
const ChatContainer = ({ selectedUser, setSelectedUser, showProfile, setShowProfile }) => {
  const scrollEnd = useRef()
  
  useEffect(()=>{
    if(scrollEnd.current){
      scrollEnd.current.scrollIntoView({ behavior: "smooth" });
    }
  },[selectedUser])
  
  return selectedUser ? (
    <div className='h-full overflow-scroll relative backdrop-blur-lg'>
      <div className='flex items-center gap-3 py-3 mx-4 border-b border-stone-500'>
        <img src={selectedUser.image || assets.profile_martin} alt="" className='w-8 rounded-full' />
        <p className='flex-1 text-lg text-white flex items-center gap-2'>
          {selectedUser.name || "Martin Jhonson"}
          <span className='w-2 h-2 rounded-full bg-green-500'></span>
        </p>
        <button
          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          onClick={() => setShowProfile(true)}
        >
          View Profile
        </button>
        <img onClick={() => setSelectedUser(null)} src={assets.arrow_icon} alt="" className='md-hidden max-w-7' />
        <img src={assets.help_icon} alt="" className='max-md:hidden max-w-5' />
      </div>
      {/* ...rest of chat UI... */}
    {/* Chat messages */}
    <div className='flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6'>
      {/* Map through chat messages */}
      {/* Data should be shown through Backend */}
    <div ref={scrollEnd}></div>
    {/* Bottom Area */}
      <div className='absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3'>
        <div className='flex-1 flex items-center bg-gray 100/12 px-3 rounded-full'>
          <input type="text" placeholder='Type your message...' className='p-2 rounded bg-stone-800 text-white flex-1 placeholder-gray-400' />
          <input type='file' id='image' accept='image/png,image/jpeg,image/jpg, image/pdf' hidden />
          <label htmlFor='image'>
            <img src={assets.gallery_icon} alt="Attach" className='w-5 mr-2 cursor-pointer' />
          </label>
          
        </div>
        <img src={assets.send_button} className='w-7 cursor-pointer' />
      </div>
    </div>
    </div>
  ) : (
    <div>
      <img src={assets.logo_icon} className='max-w-16' alt="" />
      <p className='text-lg font-medium text-white'>Chat anytime anywhere</p>
    </div>
  )
}

export default ChatContainer
