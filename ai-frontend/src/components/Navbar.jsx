import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-gray-900 shadow-lg py-4">
      <div className="container mx-auto flex justify-between items-center px-4">
        <h1 className="text-xl font-bold text-blue-400">AI Assistant</h1>
        <ul className="flex gap-6 text-gray-300">
          <li className="hover:text-blue-400 cursor-pointer">Home</li>
          <li className="hover:text-blue-400 cursor-pointer">About</li>
          <li className="hover:text-blue-400 cursor-pointer">Contact</li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
