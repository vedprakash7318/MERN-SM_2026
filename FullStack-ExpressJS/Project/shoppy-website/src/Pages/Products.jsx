
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from 'axios'
import './Products.css'

const Products = () => {
  const [products, setProducts] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/product/get-all')
      console.log(res.data)
      setProducts(res.data.products)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // Open Modal
  const handleBuy = (product) => {
    setSelectedProduct(product)
    setShowModal(true)
  }

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Place Order
  // const handlePlaceOrder = async(e) => {
  //   e.preventDefault()

  //   // console.log("Product ID:", selectedProduct._id)
  //   // console.log("Form Data:", formData)
  //   // console.log("Total Amount:", selectedProduct.productPrice)

  //   const res = await axios.post('http://localhost:4000/api/order/create',{
  //     productId: selectedProduct._id,
  //     name: formData.name,
  //     email: formData.email,
  //     phone: formData.phone,
  //     address: formData.address,
  //   })

  //   console.log(res);  

  //   const opt = {
  //     key:res.data.key,
  //     ammout:res.data.order.amount,
  //     currency:'INR',
  //     name:"My Store",
  //     description:"Order Payment",
  //     order_id:res.data.order.id,

  //     handler:async(response)=>{
  //       console.log(res);
  //       const res = await axios.post('http://localhost:400/api/order/verify',response) 
  //       console.log(res);

  //     }

  //   }
  //   const payment = new window.Razorpay(opt)
  //   payment.open()



  //   // setShowModal(false)
  //   // setFormData({
  //   //   name: '',
  //   //   email: '',
  //   //   phone: '',
  //   //   address: ''
  //   // })


  // }


  const handlePlaceOrder = async (e) => {
    e.preventDefault()

    try {
      const result = await axios.post('http://localhost:4000/api/order/create', {
        productId: selectedProduct._id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
      })

      const opt = {
        key: result.data.key,
        amount: result.data.order.amount,
        currency: 'INR',
        name: "My Store",
        description: "Order Payment",
        order_id: result.data.order.id,

        handler: async (response) => {
          const res = await axios.post(
            'http://localhost:4000/api/order/verify',
            response
          )

          console.log(res.data)

        }
      }

      const payment = new window.Razorpay(opt)
      payment.open()

    } catch (error) {
      console.log(error.response?.data || error.message)
    }
  }
  return (
    <>
      <Header />

      <div className="products-page">
        <div className="products-heading">
          <h1>Our Products</h1>
          <p>Explore our latest collection of products</p>
        </div>

        <div className="products-container">
          {products.length > 0 ? (
            products.map((product, index) => (
              <div className="product-card" key={product._id || index}>

                <div className="product-image">
                  {product.productImage && product.productImage.length > 0 ? (
                    <img
                      src={product.productImage[0].image}
                      alt={product.productName}
                    />
                  ) : (
                    <div className="no-image">
                      No Image Available
                    </div>
                  )}
                </div>

                <div className="product-details">
                  <h3>{product.productName}</h3>

                  <p className="product-description">
                    {product.productDescription}
                  </p>

                  <p className="product-description">
                    {product?.productCategory?.categoryName}
                  </p>

                  <div className="product-bottom">
                    <h2>₹{product.productPrice}</h2>

                    <button onClick={() => handleBuy(product)}>
                      Buy Now
                    </button>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <p className="no-products">No Products Available</p>
          )}
        </div>
      </div>

      {/* Order Modal */}
      {showModal && selectedProduct && (
        <div className="order-modal-overlay">
          <div className="order-modal">

            <button
              className="modal-close"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>

            <h2>Place Your Order</h2>
            <p className="modal-product-name">
              {selectedProduct.productName}
            </p>

            <form onSubmit={handlePlaceOrder}>

              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <textarea
                  name="address"
                  placeholder="Enter your address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="modal-total">
                <span>Total Amount</span>
                <h2>₹{selectedProduct.productPrice}</h2>
              </div>

              <button type="submit" className="place-order-btn">
                Place Order
              </button>

            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Products
