import React from 'react'
import { Link } from 'react-router-dom'
function Signup(){
    return(
        <div>
            <div className='flex items-center justify-center h-screen bg-slate-100'>
      <div className='bg-white w-80 p-6 rounded-xl shadow-lg'>
        <h2 className='text-2xl font-bold text-center mb-5'>signup</h2>
         <input type="text" placeholder='Username' className='w-full border p-2 rounded mb-4'/>
        <input type="text" placeholder='Email' className='w-full border p-2 rounded mb-4'/>
        <input type="password" placeholder='password'className='w-full border p-2 rounded mb-4'/>
        <button className='bg-blue-600 text-white rounded-md px-4 py-2 w-full hover:bg-blue-900 transition duration-300'>Signup</button>
        <p className='mt-3 text-center'>Already Account?{" "} <Link className='text-blue-600 hover:underline' to="/Login">Login</Link></p>
      </div>
    </div>
 
        </div>
    )
}
export default Signup

