import { Facebook, Google } from '@thesvg/react'
import React from 'react'
import { CgProfile } from 'react-icons/cg'
import { MdOutlineEmail } from 'react-icons/md'
import { TbLockPassword } from 'react-icons/tb'

const Signup = () => {
  return (
    <>
      <div className='flex justify-center items-center h-screen  bg-[#fffbd5]'>

        <section className=' w-100 shadow-2xl rounded-2xl m-8 p-4 px-8 bg-[#ffffff]'>

          <h1 className='text-3xl fotn-bold m-2 mb-6 text-center font-bold'>Create an account</h1>

          <form action="" method="post" className=''>
            <div className='w-full flex items-center border rounded-lg px-2 mb-2 hover:shadow-md/20 '>
              <CgProfile className='text-xl' />
              <input type="text" id='fullname' name='fullname' placeholder='Full Name' required
                className='w-full rounded-sm p-2 ' />
            </div>
            <div className='w-full flex items-center border rounded-lg px-2 mb-2 hover:shadow-md/20'>
              <MdOutlineEmail className='text-xl'/>
              <input type="email" id='email' name='email' placeholder='Email' required
                className=' w-full rounded-sm p-2' />
            </div>
            <div className='w-full flex items-center border rounded-lg px-2 mb-2 hover:shadow-md/20'>
              <TbLockPassword className='text-xl' />
              <input type="password" id='password' name='password' placeholder='Password' required
                className='w-full rounded-sm p-2' />
            </div>
            <div className='w-full flex items-center border rounded-lg px-2 mb-2 hover:shadow-md/20'>
              <TbLockPassword className='text-xl' />
              <input type="password" id='confirm_password' name='confirm_password' placeholder='Confirm Password' required
                className='w-full rounded-sm p-2' />
            </div>
            <button type='submit' className='bg-black text-white font-bold w-full flex gap-2 justify-center items-center hover:shadow-md/20 border rounded-lg p-2 mb-2'>
                Sign Up
                </button>
            <hr className='mt-4 mb-2'/>
            <h1 className='text-center mb-2 text-sm text-gray-500'>or signup with</h1>
              <button type='submit' className='w-full flex gap-2 justify-center items-center border rounded-lg p-2 mb-2 hover:shadow-md/20'>
                <Google className="h-6 w-6" />
                Continue With Google
                </button>
              <button type='submit' className='w-full flex gap-2 justify-center items-center border rounded-lg p-2 mb-2 hover:shadow-md/20'>
                <Facebook className="h-6 w-6" />
                Continue With Facebook
                </button>

           
          </form>


        </section>

      </div>
    </>
  )
}

export default Signup