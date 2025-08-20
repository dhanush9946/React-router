import React from 'react'
import { useNavigate } from 'react-router-dom'


function Registration() {

  const navigate = useNavigate();

  function handlelogin(){
    navigate('/login')
  }
  return (
    <div>
      <label htmlFor="">name</label>
      <input type="text" />
      <br />
      <label htmlFor="">Password</label>
      <input type="password" />
      <br />
      <label htmlFor=""> Confirm Password</label>
      <input type="password" />
      <br />
      <label htmlFor="">Phn no.</label>
      <input type="number" />
      <br />

      <button onClick={handlelogin}>Register</button>
      

    </div>
  )
}

export default Registration