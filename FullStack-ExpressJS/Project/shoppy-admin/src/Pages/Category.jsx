import React, { useEffect, useState } from 'react'
import './Category.css'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'

const Category = () => {

  const [showModal, setShowModal] = useState(false)
  const [categoryName, setCategoryName] = useState('')
  const [image,setImage] = useState(null)

  const  [category,setCategory] = useState([])


  const formData = new FormData()
  formData.append('categoryName',categoryName)
  formData.append('image',image)
  

  const handleAddCategory = async() => {
    try {
      const res = await axios.post('http://localhost:4000/api/category/add',formData,{
        headers:{
          'Authorization':localStorage.getItem('token')
        }
      })
      console.log(res);
      
    } catch (error) {
      console.log(error);
      
    }
    setCategoryName('')
    setShowModal(false)
  }

  const fetchCategory= async()=>{
    try {
      const res = await axios.get('http://localhost:4000/api/category/get-all',{
        headers:{
          'Authorization':localStorage.getItem('token')
        }
      })
      console.log(res);
      setCategory(res.data.category)
      
    } catch (error) {
      console.log(error);
      
    }
  }


  useEffect(()=>{
    if(!localStorage.getItem('token')){
      window.location.href = '/'
    }else{
      fetchCategory()
    }
  },[])
  return (
  <>
  <DashboardLayout>
      <div className="category-container">

      {/* Header */}
      <div className="category-header">
        <h2>All Category</h2>

        <button
          className="add-category-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Category
        </button>
      </div>

     <br /> <br />

     <table border='1' cellPadding='0' cellSpacing='0' width='100%'>
      <tr>
        <th>Sr. No.</th>
        <th>Category Name</th>
        <th>Category Image</th>
        <th colSpan={2}>Action</th>
      </tr>
      <tbody>
        {
          category.map((data,i)=>(
            <tr key={i}>
              <td>{i+1}</td>
              <td>{data.categoryName}</td>
              <td><img src={data.image} width='100px' height='100px' /></td>
              <td>Edit</td>
              <td>Delete</td>
            </tr>
          ))
        }
      </tbody>
     </table>

    </div>

      {/* Modal */}
      {showModal && (
        <div className="category-modal-overlay">

          <div className="category-modal">

            <div className="modal-header">
              <h3>Add Category</h3>

              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                &times;
              </button>
            </div>

            <div className="modal-body">
              <label>Category Name</label>

              <input
                type="text"
                placeholder="Enter category name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
              />
            </div>
            <div className="modal-body">
              <label>Category Image</label>

              <input
                type="file"
                placeholder="Enter category name"
                onChange={(e)=>setImage(e.target.files[0])}
              />
            </div>

            <div className="modal-footer">
              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                className="save-category-btn"
                onClick={handleAddCategory}
              >
                Add
              </button>
            </div>

          </div>
        </div>
      )}

  </DashboardLayout>
  </>
  )
}

export default Category
