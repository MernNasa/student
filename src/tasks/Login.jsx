import React from 'react'

const Login = ({setStatus}) => {
  return (
    <div className='login'>
        <div className="loginform">
            <button onClick={()=>setStatus(false)}>close</button>
        </div>
    </div>
  )
}

export default Login