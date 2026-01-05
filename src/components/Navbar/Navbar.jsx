import React from 'react'
import { FaCartShopping } from 'react-icons/fa6'

import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar bg-base-100 shadow-md">
  <div className=" container items-center flex">
    <Link to={"/"} className="btn btn-ghost text-xl mr-auto">USER</Link>
  </div>
  <button className='btn'>
    <FaCartShopping size={24} />
  </button>
    </header>
  )
}

export default Navbar
