
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './CSS/Profile.css'

const Profile = () => {

  const [user, setUser] = useState({})
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()
  const api_url = import.meta.env.VITE_API_URL
  const token = sessionStorage.getItem('token')

  const fetchUser = async () => {
    try {
      const res = await axios.get(`${api_url}/api/user/get-single`, {
        headers: {
          Authorization: token
        }
      })
      setUser(res.data.user)

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }

    fetchUser()
  }, [])

  return (
    <>
      <Header />

      <div className="profile-container">

        <div className="profile-wrapper">

          <div className="profile-heading">
            <h1>My Profile</h1>
            <p>Manage your personal information</p>
          </div>

          {loading ? (
            <div className="profile-loading">
              Loading Profile...
            </div>
          ) : (

            <div className="profile-card">

              {/* Profile Header */}
              <div className="profile-top">

                <div className="profile-image">
                  {user.image ? (
                    <img src={user.image} alt="Profile" />
                  ) : (
                    <span>
                      {user.name?.charAt(0)?.toUpperCase() || 'U'}
                    </span>
                  )}
                </div>

                <div className="profile-user-info">
                  <h2>{user.name || 'User'}</h2>
                  <p>{user.email}</p>
                  <span className="profile-role">
                    {user.role || 'user'}
                  </span>
                </div>

              </div>

              <div className="profile-divider"></div>

              {/* Personal Information */}
              <div className="profile-details-heading">
                <h3>Personal Information</h3>
              </div>

              <div className="profile-details">

                <div className="profile-field">
                  <label>Full Name</label>
                  <p>{user.name || 'Not Available'}</p>
                </div>

                <div className="profile-field">
                  <label>Email Address</label>
                  <p>{user.email || 'Not Available'}</p>
                </div>

                <div className="profile-field">
                  <label>Phone Number</label>
                  <p>{user.phone || 'Not Available'}</p>
                </div>

                <div className="profile-field">
                  <label>Gender</label>
                  <p>{user.gender || 'Not Available'}</p>
                </div>

                <div className="profile-field">
                  <label>Pin Code</label>
                  <p>{user.pincode || 'Not Available'}</p>
                </div>

                <div className="profile-field">
                  <label>Account Role</label>
                  <p>{user.role || 'user'}</p>
                </div>

              </div>

              {/* Edit Profile */}
              <div className="profile-actions">
                <button onClick={() => navigate('/edit-profile')}>
                  Edit Profile
                </button>
              </div>

            </div>
          )}

        </div>

      </div>

      <Footer />
    </>
  )
}

export default Profile
