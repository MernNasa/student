import React from 'react'

const Nav = ({setStatus}) => {
  return (
    <div className='nav'>
        <button onClick={()=>setStatus(true)}>
            Login
        </button>
    </div>
  )
}

export default Nav