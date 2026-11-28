import React, { useEffect, useState } from 'react'
import './CSS/Profile.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Modal from 'react-bootstrap/Modal';

const Profile = () => {
    const navigate = useNavigate()
    const token = localStorage.getItem('token')

    const [user, setUser] = useState([])
    const [modalOpen,setModalOpen] = useState(false)

    const [formData,setFormData] = useState({
        name:"",
        email:'',
        DOB:'',
        phone:'',
        address:'',
        PinCode:''
    })



    const api_url = import.meta.env.VITE_API_URL

    const getProfile = async () => {
        try {
            const res = await axios.get(
                `${api_url}/api/user/get-single-user`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            )
            setUser(res.data.user)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (!token) {
            navigate('/login')
            return
        }

        getProfile()
    }, [])


    const handleEdit = ()=>{
        setFormData({
            name:user.name || "",
            email:user.email || "",
            DOB:user.DOB || "",
            phone:user.phone || "",
            address:user.addrss || "",
            PinCode:user.PinCode || ""

        })
        setModalOpen(true)
    }

    const handleChange = (e)=>{
        const {name,value} = e.target
        setFormData({
            ...formData,
            [name]:value
        })
    }


    const updateUser = async()=>{
        console.log(formData);
        try {
            const res = await axios.put(`${api_url}/api/user/update-profile`,formData,{
                headers:{
                    Authorization:token
                }
            })
            console.log(res);
        } catch (error) {
            console.log(error);
            
        }
    }

    return (
        <>
            <div className="profile-page">
                <div className="profile-container">

                    <div className="profile-heading">
                        <div>
                            <h2>My Profile</h2>
                            <p>Manage and view your personal information</p>
                        </div>
                    </div>

                    <div className="profile-card">

                        <div className="profile-banner">
                            <div className="banner-content">
                                <span>PERSONAL ACCOUNT</span>
                                <h2>Welcome, {user?.name || 'User'}!</h2>
                                <p>Here is your profile information</p>
                            </div>
                        </div>

                        <div className="profile-user-info">
                            <div className="profile-avatar">
                                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                            </div>

                            <div className="user-basic-info">
                                <h2>{user?.name || 'User Name'}</h2>
                                <p>{user?.email || 'user@example.com'}</p>
                                <span className="account-status">
                                    <span></span> Active Account
                                </span>
                            </div>
                            <button onClick={handleEdit}>Edit</button>
                        </div>

                        <div className="profile-content">

                            <div className="content-heading">
                                <h3>Personal Information</h3>
                                <p>Your registered personal details</p>
                            </div>

                            <div className="profile-grid">

                                <div className="profile-field">
                                    <label>Full Name</label>
                                    <div className="field-value">
                                        <span>👤</span>
                                        {user?.name || 'Not Available'}
                                    </div>
                                </div>

                                <div className="profile-field">
                                    <label>Email Address</label>
                                    <div className="field-value">
                                        <span>✉</span>
                                        {user?.email || 'Not Available'}
                                    </div>
                                </div>

                                <div className="profile-field">
                                    <label>Phone Number</label>
                                    <div className="field-value">
                                        <span>☎</span>
                                        {user?.phone || 'Not Available'}
                                    </div>
                                </div>

                                <div className="profile-field">
                                    <label>Date of Birth</label>
                                    <div className="field-value">
                                        <span>📅</span>
                                        {user?.DOB || 'Not Available'}
                                    </div>
                                </div>

                                <div className="profile-field full-field">
                                    <label>Address</label>
                                    <div className="field-value">
                                        <span>📍</span>
                                        {user?.addrss || 'Not Available'}
                                    </div>
                                </div>

                                <div className="profile-field">
                                    <label>PIN Code</label>
                                    <div className="field-value">
                                        <span>📮</span>
                                        {user?.PinCode || 'Not Available'}
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
          <Modal show={modalOpen}>
            <Modal.Header>  
            <h1>Update Profile</h1>
            </Modal.Header>
            <Modal.Body>
                <input type="text" name='name'   value={formData.name} onChange={handleChange}/> <br /> <br />
                <input type="text" name='email'  value={formData.email} onChange={handleChange}/> <br /> <br />
                <input type="text" name='phone'  value={formData.phone} onChange={handleChange}/> <br /> <br />
                <input type="date" name='DOB'  value={formData.DOB} onChange={handleChange}/> <br /> <br />
                <input type="text" name='address'  value={formData.address} onChange={handleChange}/> <br /> <br />
                <input type="text" name='PinCode'  value={formData.PinCode} onChange={handleChange}/> <br /> <br />
                <button onClick={updateUser}>Update</button>
            </Modal.Body>
            <Modal.Footer>
                <button onClick={()=>setModalOpen(false)}>Close</button>
            </Modal.Footer>
          </Modal>


        </>
    )
}

export default Profile
