import React, { useState } from "react";
import "./Signup.css";
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Signup = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const api_url = import.meta.env.VITE_API_URL
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("Signup Form Data:", formData);
      try {
          const res = await axios.post(`${api_url}/api/user/register`,formData)
          if(res.success){
            alert("Signup successfully")
          }
      } catch (error) {
        console.log(error);
        
      }
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: ""
    });
  };


  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      navigate('/profile')
    }
  },[])


  return (
    <>
  <Header/>

    <div className="signup-container">

      <div className="signup-card">

        <div className="signup-heading">
          <h1>Shoppy</h1>
          <h2>Create Account</h2>
          <p>Join Shoppy and start shopping today!</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              minLength="6"
              required
            />
          </div>

          {/* Submit */}
          <button type="submit" className="signup-submit">
            Create Account
          </button>

        </form>

        <div className="signup-footer">
          Already have an account?
          <a href="/login"> Login</a>
        </div>

      </div>

    </div>


    <Footer/>
    </>
  );
};

export default Signup;
