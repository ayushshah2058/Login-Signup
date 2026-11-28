import { Facebook, Google } from '@thesvg/react'
import { MdOutlineEmail } from 'react-icons/md'
import { TbLockPassword } from 'react-icons/tb'
import { Link } from 'react-router'
import Navbar from '../Components/Navbar'

const Login = () => {
  return (
    <>
    <Navbar/>
    <div className='flex justify-center h-screen  bg-[#fffbd5]'>

        <section className=' w-100 h-max shadow-2xl rounded-2xl m-4  p-4 px-8 bg-[#ffffff]'>
    
              <h1 className='text-3xl fotn-bold m-2 mb-6 text-center font-bold'>Welcome Back</h1>
    
              <form action="" method="post" className=''>
                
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
                <h1 className='text-right mb-2 text-sm text-gray-500 underline'><a href="">forget password</a></h1>
                <button type='submit' className='bg-black text-white font-bold w-full flex gap-2 justify-center items-center hover:shadow-md/20 border rounded-lg p-2 mb-2'>
                    Get Started
                    </button>
                <hr className='mt-4 mb-2'/>
                <h1 className='text-center mb-2 text-sm text-gray-500'>or </h1>
                  <button type='submit' className='w-full flex gap-2 justify-center items-center border rounded-lg p-2 mb-2 hover:shadow-md/20'>
                    <Google className="h-6 w-6" />
                    Continue With Google
                    </button>
                  <button type='submit' className='w-full flex gap-2 justify-center items-center border rounded-lg p-2 mb-2 hover:shadow-md/20'>
                    <Facebook className="h-6 w-6" />
                    Continue With Facebook
                    </button>
                  <h1 className='text-center mb-2 text-sm text-gray-500'>Don't have an account? <span className='font-bold'><Link to="/signup">Sign Up</Link></span></h1>
    
               
              </form>
    
    
            </section>
    
          </div>
    
    
    </>
  )
}

export default Login