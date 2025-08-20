import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate();

  function handleLogin(){
    navigate('/')
  }
  
  return (
    <div>
      <label htmlFor="">Username</label>
      <input type="text" />
      <br />
      <label>Password</label>
      <input type="password" />
      <br />
      <button onClick={handleLogin}>Login</button>
      
    </div>
  )
}

export default Login