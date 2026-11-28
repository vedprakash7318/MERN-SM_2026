import React, { useState } from 'react'
import axios from 'axios'
const Signup = () => {
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const api_url = import.meta.env.VITE_API_URL

    const handleSubmit = async()=>{
        try {
            const res = await axios.post(`${api_url}/api/user/register`,{name,email,password})

            console.log(res);
            if(res.data.success){
              alert("User registered Successfully")
            }else{
              alert(res.data.message)
            }
            
        } catch (error) {
          console.log(error);
          
        }
        
    }
  return (
    <>
        <h2>Sign Up Here</h2>

        <input type="text" name='name' placeholder='Enter your name' value={name} onChange={(e)=>setName(e.target.value)}/> <br /> <br />
        <input type="email" required name='email' placeholder='Enter your email' value={email} onChange={(e)=>setEmail(e.target.value)}/> <br /> <br />
        <input type="password" required name='password' placeholder='Create password' value={password} onChange={(e)=>setPassword(e.target.value)}/> <br /> <br />
        <button onClick={handleSubmit}>Sign Up</button>
    
    
    </>
  )
}

export default Signup