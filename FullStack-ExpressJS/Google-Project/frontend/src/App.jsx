import React from 'react'
import { GoogleLogin } from '@react-oauth/google'
import axios from 'axios'
const App = () => {
  const handleLogin = async(data)=>{
    try {
        const token = data.credential

        const res = await axios.post('http://localhost:4000/api/user/g-login',{token})
        console.log(res);
        
        
    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <>
      <h1>Google Login</h1>

      <GoogleLogin
        onSuccess={handleLogin}
        onError={(error) => {
          alert(error)
        }}
      />

    </>
  )
}

export default App