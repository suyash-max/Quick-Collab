import React from 'react'
import assets from '../assets/assets'
import { useState } from 'react'

const LoginPage = () => {
  const [currState, setCurrState] = useState("SignUp")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [dataSubmitted, setDataSubmitted] = useState(false)

  // Toggle between SignUp and Login
  const handleToggle = () => {
    setCurrState(currState === "SignUp" ? "Login" : "SignUp")
    setDataSubmitted(false)
    setFullName("")
    setEmail("")
    setPassword("")
  }

  // Dummy submit handler
  const handleSubmit = (e) => {
    e.preventDefault()
    setDataSubmitted(true)
  }

  return (
    <div className='min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop:blur-2xl'
      style={{ backgroundImage: `url(${assets.background})` }}>
      <img src={assets.logo_big} className='w-[min(30vw,250px)] drop-shadow-lg' alt="Logo" />
      <form
        className='border-2 bg-white/10 text-white border-gray-500 p-8 flex flex-col gap-6 rounded-xl shadow-2xl max-w-md w-full backdrop-blur-lg'
        onSubmit={handleSubmit}
      >
        <div className='flex justify-between items-center mb-2'>
          <h2 className='font-semibold text-3xl capitalize tracking-wide'>{currState}</h2>
          <img
            src={assets.arrow_icon}
            className='w-6 cursor-pointer transition-transform hover:rotate-180'
            alt="Toggle"
            onClick={handleToggle}
            title={`Switch to ${currState === "SignUp" ? "Login" : "SignUp"}`}
          />
        </div>
        {currState === 'SignUp' && !dataSubmitted && (
          <input
            type='text'
            className='p-3 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/80 text-gray-900 placeholder-gray-500 transition'
            placeholder='Full Name'
            required
            value={fullName}
            onChange={e => setFullName(e.target.value)}
          />
        )}
        {!dataSubmitted && (
          <>
            <input
              onChange={e => setEmail(e.target.value)}
              value={email}
              type='email'
              className='p-3 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/80 text-gray-900 placeholder-gray-500 transition'
              placeholder='Email'
              required
            />
            <input
              onChange={e => setPassword(e.target.value)}
              value={password}
              type='password'
              className='p-3 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/80 text-gray-900 placeholder-gray-500 transition'
              placeholder='Password'
              required
            />
          </>
        )}
        <button
          type='submit'
          className='mt-4 py-3 px-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition-transform duration-150'
        >
          {currState === 'SignUp' && !dataSubmitted ? 'Sign Up' : 'Log In'}
        </button>
        <div className='text-center mt-2'>
          <span className='text-gray-300'>
            {currState === "SignUp" ? "Already have an account?" : "Don't have an account?"}
          </span>
          <button
            type='button'
            className='ml-2 text-blue-300 underline hover:text-blue-500 transition'
            onClick={handleToggle}
          >
            {currState === "SignUp" ? "Login" : "Sign Up"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default LoginPage
