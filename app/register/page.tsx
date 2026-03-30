"use client"

import React from 'react'
import { ChangeEvent, useState } from 'react'
import { registerUser } from '../actions/User'
import { useRouter } from 'next/navigation'


const Page = () => {
    const [user, setUser] = useState({
        firstname:"mollis",
        lastname:"",
        email:" ",
        password:" "
    })

    const handleInputChange =
     (e: ChangeEvent<HTMLInputElement>)=>{

        const name = e.target.name
        const value = e.target.value

        setUser({...user,
            
            [name]:value,
        })
    }

    // const router = useRouter()
    const handleRegisterUser =() => {
         registerUser(user)
        // router.push("/login")
    }
  

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
  <div className="max-w-md w-full space-y-8 bg-white rounded-2xl shadow-xl p-8 md:p-10">
    
    {/* Header Section */}
    <div className="text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
        Create Account
      </h1>
      <p className="text-gray-500 text-sm">
        Join us today and get started
      </p>
    </div>
    
    {/* Form */}
    <form className="space-y-5">
      
      {/* First Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          First Name
        </label>
        <input 
          type="text"
          placeholder="Enter your first name"
          onChange={handleInputChange}
          name="firstname"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-200 bg-gray-50 hover:bg-white"
        />
      </div>
      
      {/* Last Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Last Name
        </label>
        <input 
          type="text"
          placeholder="Enter your last name"
           onChange={handleInputChange}
          name="lastname"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-200 bg-gray-50 hover:bg-white"
        />
      </div>
      
      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address
        </label>
        <input 
          type="email"
           onChange={handleInputChange}
          placeholder="you@example.com"
          name="email"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-200 bg-gray-50 hover:bg-white"
        />
      </div>
      
      {/* Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input 
          type="password"
           onChange={handleInputChange}
          placeholder="Create a strong password"
          name="password"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-200 bg-gray-50 hover:bg-white"
        />
      </div>
      
      {/* Submit Button */}
      <button 
      onClick={handleRegisterUser}
        type="submit"
        className="w-full bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Sign Up
      </button>
      
    </form>
    
    {/* Footer */}
    <div className="text-center pt-4">
      <p className="text-sm text-gray-600">
        Already have an account? 
        <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold ml-1 hover:underline">
          Sign in
        </a>
      </p>
    </div>
    
  </div>
</div>
  )
}

export default Page