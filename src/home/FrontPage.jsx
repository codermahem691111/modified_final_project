import React from 'react'
import { Link } from 'react-router-dom'

function FrontPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-8">
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">smart-pharma</h1>
        <Link
          to="/dashboard"
          className="inline-block px-8 py-4 text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
        >
          go to dashboard
        </Link>
      </div>
    </div>
  )
}

export default FrontPage


