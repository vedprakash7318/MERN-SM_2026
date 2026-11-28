import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Login.css";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate()
  const api_url = import.meta.env.VITE_API_URL
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${api_url}/api/user/login`,formData)
      console.log(res);
      
      sessionStorage.setItem('token',res.data.token)
      alert("Login Form Submitted Successfully!");
      console.log(res);
      
    } catch (error) {
      console.log(error);
      
    }

    setFormData({
      email: "",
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

     <div className="login-container">

      <div className="login-card">

        {/* Heading */}
        <div className="login-heading">
          <h1>Shoppy</h1>
          <h2>Welcome Back!</h2>
          <p>Please login to your account</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="login-form-group">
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

          {/* Password */}
          <div className="login-form-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="6"
              />

              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="login-options">
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button type="submit" className="login-submit">
            Login
          </button>

        </form>

        {/* Signup Link */}
        <div className="login-footer">
          Don't have an account?
          <Link to="/signup"> Sign Up</Link>
        </div>

      </div>

    </div>

   <Footer/>
   </>
  );
};

export default Login;
