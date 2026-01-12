import React from 'react'
import { FaCartShopping } from 'react-icons/fa6'
import { useSelector } from 'react-redux'

import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigete = useNavigate()
  const cartProducts = useSelector((state)=> state.products)

  const handleClick = () => {
navigete("/cart")
  }

  return (
    <header className="navbar bg-base-100 shadow-md">
  <div className=" container items-center ">
    <Link to={"/"} className="btn btn-ghost text-xl mr-auto">product</Link>
 
  <button onClick={handleClick} type='button' className='relative flex'>
{!!cartProducts.length &&(<span
  className="absolute top-0 right-0 bg-primary rounded-2xl w-6 
 translate-x-1/2 -translate-y-1/2 text-center"
>
  {cartProducts.length}
</span>)}

    <FaCartShopping size={24} />
  </button>
   </div>
    </header>
  )
}

export default Navbar
