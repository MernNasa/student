import React from 'react'
import Cart from './Cart'

const NavList = () => {
  return (
    <div id='navlist'>
        <ul>
            <li>👜 head</li>
            <li>head</li>
            <li>head</li>
            <li>head</li>
            <li>head</li>
            <li>
                <Cart/>
            </li>
              <button>Login</button>
        </ul>
      
    </div>
  )
}

export default NavList