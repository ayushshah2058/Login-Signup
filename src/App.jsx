import { CiLocationArrow1 } from 'react-icons/ci'
import './App.css'
import { Link } from 'react-router'

function App() {

  return (
    <>
     
    <ul className='flex justify-center gap-8 text-3xl font-bold bg-purple-700 text-white m-4 p-4'>

    <Link to='/login'>Login</Link>
    <Link to='/signup'>Signup</Link>
    </ul>

    </>
  )
}

export default App
