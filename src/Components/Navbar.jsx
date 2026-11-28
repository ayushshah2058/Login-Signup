import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <>
    
    <nav className='flex justify-center p-2 bg-white shadow-md/20'>
        <ul className='flex gap-4 items-center text-xl font-medium'>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
        </ul>
    </nav>
    
    
    </>
  )
}

export default Navbar