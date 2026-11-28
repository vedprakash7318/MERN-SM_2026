import React, { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
const Login = () => {
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [loading,setLoading] = useState(false)
    const api_url = import.meta.env.VITE_API_URL

    const navigate = useNavigate()

    const handleSubmit = async()=>{
      try {
        setLoading(true)
            const res = await axios.post(`${api_url}/api/user/login`,{email,password})
            console.log(res);
            
            if(res.data.success){
              setLoading(false)
              localStorage.setItem('token',res.data.token)
              navigate('/profile')

            }else{
              alert(res.data.message)
              setLoading(false)
            }
        } catch (error) {
          console.log(error);
          setLoading(false)
        }finally{
          setLoading(false)
        }
        
    }
  return (
    <>
        <h2>Login Here</h2>
        <input type="email" required name='email' placeholder='Enter your email' value={email} onChange={(e)=>setEmail(e.target.value)}/> <br /> <br />
        <input type="password" required name='password' placeholder='Create password' value={password} onChange={(e)=>setPassword(e.target.value)}/> <br /> <br />
        <button onClick={handleSubmit}>
          {loading ? "Loading" :"Login"}
        </button>
    
    
    </>
  )
}

export default Login