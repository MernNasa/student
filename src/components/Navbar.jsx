import React from 'react'
import Logo from './Logo'
import NavList from './NavList'

const Navbar = () => {
  return (
    <div id='navbar'>
        <div id='navbox'>
            <div className="leftnav">
               <Logo/>
            </div>
            <div className="rightnav">
                <NavList/>
            </div>
        </div>
    </div>
  )
}

export default Navbar