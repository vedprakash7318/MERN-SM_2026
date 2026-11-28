import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'

const Users = () => {
    const [users,setUsers] = useState()

    const fetchUsers = async()=>{
        try {
            const res = await axios.get('http://localhost:4000/api/user/get-all',{
                headers:{
                    'Authorization':sessionStorage.getItem('token')
                }
            })
            console.log(res);
            
        } catch (error) {
            console.log(error);
        }

    }

    useEffect(()=>{
        fetchUsers()
    },[])
  return (
   <DashboardLayout>
        <h1>Users</h1>
   </DashboardLayout>
  )
}

export default Users