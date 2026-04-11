
import { NavLink } from 'react-router'
import './App.css'
import { Outlet } from 'react-router'

function App() {

  return (
    <div className='max-w-[90%] mx-auto mt-5'>

<div className="navbar bg-base-100">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <div
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       <NavLink to={'/'} className={({isActive})=>isActive?"btn btn-outline btn-success border-2 border-green-500 hover:bg-transparent hover:bg-none text-green-400":"btn btn-ghost"}>Home</NavLink>
        <NavLink to={'/Listed'} className={({isActive})=>isActive?"btn btn-outline btn-success border-2 border-green-500 hover:bg-transparent hover:bg-none text-green-400":"btn btn-ghost"}>Listed Books</NavLink>
        <NavLink to={'/notfound'} className={({isActive})=>isActive?"btn btn-outline btn-success border-2 border-green-500 hover:bg-transparent hover:bg-none text-green-400":"btn btn-ghost"}>Pages to Read</NavLink>
      </div>
      {/* <Outlet></Outlet> */}
    </div>
    <a className="btn btn-ghost text-xl font-bold">Book vibe</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <nav className="menu menu-horizontal px-1 flex gap-x-3.5">    
        <NavLink to={'/'} className={({isActive})=>isActive?"btn btn-outline btn-success border-2 border-green-500 hover:bg-transparent hover:bg-none text-green-400":"btn btn-ghost"} >Home</NavLink>
        <NavLink to={'/Listed'} className={({isActive})=>isActive?"btn btn-outline btn-success border-2 border-green-500 hover:bg-transparent hover:bg-none text-green-400":"btn btn-ghost"}>Listed Books</NavLink>
        <NavLink to={'/pagetoread'} className={({isActive})=>isActive?"btn btn-outline btn-success border-2 border-green-500 hover:bg-transparent hover:bg-none text-green-400":"btn btn-ghost"}>Pages to Read</NavLink>
    </nav>
  </div>
  <div className="navbar-end ">
        <button className='btn btn-success mr-3'>sign in</button>
        <button className='btn btn-info'>sign up</button>
  </div>
</div>  <Outlet></Outlet>

    </div>
  )
}

export default App
