import { useState } from "react"
import assets, { userDummyData } from "../assets/assets"

const SideBar = ({ selectedUser, setSelectedUser }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredUsers = userDummyData.filter((user) => user.fullName.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleProfileClick = () => {
    console.log("Navigate to profile")
    setIsMenuOpen(false)
  }

  const handleLogout = () => {
    console.log("Logout clicked")
    setIsMenuOpen(false)
  }

  return (
    <div
      className={`bg-[#8185B2]/10 h-full p-6 rounded-r-xl overflow-y-auto text-white ${
        selectedUser ? "max-md:hidden" : ""
      }`}
    >
      <div className="pb-6 border-b border-white/10">
        <div className="flex justify-between items-center mb-6">
          <img src={assets.logo || "/placeholder.svg"} alt="logo" className="max-w-40 h-auto" />
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2.5 hover:bg-white/15 rounded-xl transition-all duration-200 hover:scale-105"
              aria-label="Open menu"
            >
              <img src={assets.menu_icon || "/placeholder.svg"} alt="menu" className="h-5 w-5" />
            </button>
            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-3 bg-white/15 backdrop-blur-md rounded-xl p-4 min-w-[160px] shadow-xl border border-white/20 z-10">
                <button
                  className="block w-full text-left text-white hover:text-blue-300 transition-colors py-2 px-2 rounded-lg hover:bg-white/10"
                  onClick={handleProfileClick}
                >
                  Edit profile
                </button>
                <hr className="my-3 border-white/20" />
                <button
                  className="block w-full text-left text-white hover:text-red-300 transition-colors py-2 px-2 rounded-lg hover:bg-white/10 text-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white/15 backdrop-blur-sm rounded-xl flex items-center gap-3 py-3.5 px-4 border border-white/20 hover:border-white/30 transition-colors">
          <img src={assets.search_icon || "/placeholder.svg"} alt="search" className="h-5 w-5 opacity-70" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-white placeholder-white/50 text-sm flex-1"
          />
        </div>
      </div>

      <div className="pt-4 space-y-2">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user, index) => (
            <div
              key={user.id || index}
              onClick={() => setSelectedUser(user)}
              className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200 hover:bg-white/15 hover:scale-[1.02] relative ${
                selectedUser?.id === user.id ? "bg-white/20 border border-white/30 shadow-lg" : "hover:shadow-md"
              }`}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={user?.profilePic || assets.avatar_icon}
                  alt={`${user.fullName}'s profile`}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
                />
                <div
                  className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
                    index < 3 ? "bg-green-500" : "bg-gray-500"
                  }`}
                ></div>
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate text-base leading-tight">{user.fullName}</p>
                <p className={`text-sm mt-1 ${index < 3 ? "text-green-400" : "text-gray-400"}`}>
                  {index < 3 ? "Online" : "Offline"}
                </p>
              </div>

              {index > 2 && (
                <div className="bg-blue-500 text-white text-xs h-6 w-6 flex justify-center items-center rounded-full font-semibold shadow-md">
                  {index}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-white/60">
            <p className="text-base">No users found</p>
            <p className="text-sm mt-1 text-white/40">Try adjusting your search</p>
          </div>
        )}
      </div>

      {isMenuOpen && <div className="fixed inset-0 z-0" onClick={() => setIsMenuOpen(false)} />}
    </div>
  )
}

export default SideBar
