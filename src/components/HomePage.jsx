import React from 'react'
import { useNavigate } from 'react-router-dom'

function HomePage() {

  const navigate = useNavigate();

  function handleLogin(){
    navigate('/login');
  }


    function handleRegister(){
    navigate('/register')
  }
  return (
    <div>
      <h1>Welcome to  the  home page</h1>

      <button onClick={handleRegister}>Register</button>
      <br />
      <p>if you have an account,then please</p>

      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default HomePage