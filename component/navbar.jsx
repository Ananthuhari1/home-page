
import React from 'react'

export default function Navbar() {
  return (

    <nav className="bg-pink-300 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        <div className="text-2xl font-bold text-white">Readers World</div>


        <ul className="flex space-x-6 text-white font-semibold">
          <li>
            <a href="/" className="hover:text-yellow-300 transition">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-yellow-300 transition">
              About
            </a>
          </li>
          <li>
            <a href="/user" className="hover:text-yellow-300 transition">
              User
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}