
import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'
import './Products.css'

const Products = () => {

  const [showModal, setShowModal] = useState(false)
  const [categories, setCategories] = useState([])
  const [images, setImages] = useState([])

  const [product, setProduct] = useState({
    productName: '',
    productDescription: '',
    productPrice: '',
    category: ''
  })

  // Fetch Categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/category/get-all',{
        headers: {
          'Authorization': localStorage.getItem('token')
        }
      })
      setCategories(res.data.category || res.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  // Handle Input
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    })
  }

  // Handle Multiple Images
  const handleImages = (e) => {
    setImages(Array.from(e.target.files))
  }

  // Submit Product
  const handleSubmit = async(e) => {
    e.preventDefault()

    console.log({
      ...product,
      images
    })


    try {
      const formData = new FormData()
      formData.append('productName', product.productName)
      formData.append('productDescription', product.productDescription)
      formData.append('productPrice', product.productPrice)
      formData.append('productCategory', product.category)
      
      images.forEach((img) => {
        formData.append('productImage', img)
      })
      const res = await axios.post('http://localhost:4000/api/product/add',formData,{
        headers:{
          'Authorization': localStorage.getItem('token'),
        }
      })
      console.log(res);
      
    } catch (error) {
      console.log(error);
      
    }
    




    setProduct({
      productName: '',
      productDescription: '',
      productPrice: '',
      category: ''
    })

    setImages([])
    setShowModal(false)
  }

  return (
    <DashboardLayout>
      <div className="products-page">

        {/* Header */}
        <div className="products-header">
          <h2>All Products</h2>

          <button
            className="add-product-btn"
            onClick={() => setShowModal(true)}
          >
            + Add Product
          </button>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="product-modal-overlay">
            <div className="product-modal">

              <div className="modal-header">
                <h2>Create Product</h2>

                <button
                  className="close-btn"
                  onClick={() => setShowModal(false)}
                >
                  &times;
                </button>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="form-group">
                  <label>Product Name</label>
                  <input
                    type="text"
                    name="productName"
                    placeholder="Enter product name"
                    value={product.productName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Product Description</label>
                  <textarea
                    name="productDescription"
                    placeholder="Enter product description"
                    value={product.productDescription}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Product Price</label>
                  <input
                    type="number"
                    name="productPrice"
                    placeholder="Enter product price"
                    value={product.productPrice}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>

                    {categories.map((item) => (
                      <option key={item._id} value={item._id}>
                        {item.categoryName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Product Images</label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImages}
                    required
                  />

                  {images.length > 0 && (
                    <div className="image-preview">
                      {images.map((img, index) => (
                        <img
                          key={index}
                          src={URL.createObjectURL(img)}
                          alt={`Preview ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="submit-btn">
                    Add Product
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  )
}

export default Products
