import React, { useEffect, useState } from 'react'
import './CSS/Products.css'
import Modal from 'react-bootstrap/Modal';
import axios from 'axios';
import Table from 'react-bootstrap/Table';


const Products = () => {
  const [products, setProducts] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [tittle, setTittle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [image, setImage] = useState(null)
  const api_url = import.meta.env.VITE_API_URL
  const [isEditMode, setIsEditMode] = useState(false)
  const [editId, setEditId] = useState(null)
  const [viewModal, setViewModal] = useState(false)
  const [filteredData,setFilteredData] = useState(null)

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${api_url}/api/product/get-all`)
      console.log(res);
      setProducts(res.data.products)
    } catch (error) {
      console.log(error);
    }
  }



  const handleSubmit = async () => {

    const formData = new FormData()

    formData.append('tittle', tittle)
    formData.append('description', description)
    formData.append('price', price)
    if (image) {
      formData.append('image', image)
    }
    try {
      let res;
      if (isEditMode) {
        res = await axios.put(`${api_url}/api/product/update/${editId}`, formData)
      } else {
        res = await axios.post(`${api_url}/api/product/add`, formData)
      }
      if (res.data.success) {
        setModalOpen(false)
        fetchProducts()

      }

    } catch (error) {
      console.log(error);

    }

  }

  const handleDelete = async (id) => {
    console.log(id);
    try {
      const res = await axios.delete(`${api_url}/api/product/delete/${id}`)
      fetchProducts()
    } catch (error) {
      console.log(error);

    }

  }

  const handleEdit = async (data) => {
    try {
      setTittle(data.tittle)
      setDescription(data.description)
      setPrice(data.price)
      setEditId(data._id)
      setIsEditMode(true)
      setModalOpen(true)
    } catch (error) {
      console.log(error);

    }
  }


  const resetForm = () => {
    setTittle('')
    setDescription('')
    setPrice('')
    setImage(null)
    setEditId(null)
    setIsEditMode(false)
  }

  const handleAdd = () => {
    resetForm()
    setModalOpen(true)
  }
  const handleView = (id) => {
    setViewModal(true)
    let fld = products.find((d)=>d._id==id)
    setFilteredData(fld)
    
  }

  useEffect(() => {
    fetchProducts()
  }, [])
  return (
    <>
      <h1>All Products</h1>
      <button onClick={handleAdd}>Add Products</button>

      <Table bordered striped responsive>
        <thead>
          <tr>
            <th>Sr No.</th>
            <th>Tittle</th>
            <th>Description</th>
            <th>Price</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            products.map((data, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{data.tittle}</td>
                <td>{data.description}</td>
                <td>{data.price}</td>
                <td><img src={data.image} alt={data.tittle} width={100} /></td>
                <td>
                  <button onClick={() => handleEdit(data)}>Edit</button>
                  <button onClick={() => handleDelete(data._id)}>Delete</button>
                  <button onClick={() => handleView(data._id)}>view</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </Table>





      <Modal show={modalOpen}>
        <Modal.Header>
          <h1>{isEditMode ? "Update product" : "Add Products"}</h1>
        </Modal.Header>
        <Modal.Body>

          <input type="text" value={tittle} placeholder='Tittle' name='tittle' onChange={(e) => setTittle(e.target.value)} /> <br /> <br />
          <input type="text" value={description} name='description' placeholder='Description' onChange={(e) => setDescription(e.target.value)} /> <br /> <br />
          <input type="text" value={price} name='price' placeholder='price' onChange={(e) => setPrice(e.target.value)} /> <br /> <br />
          <input type="file" name='image' onChange={(e) => setImage(e.target.files[0])} /><br /> <br />

          <button onClick={handleSubmit}>
            {
              isEditMode ? "Update" : "Add"
            }
          </button>

        </Modal.Body>
        <Modal.Footer>
          <button onClick={() => setModalOpen(false)}>Close</button>
        </Modal.Footer>
      </Modal>



      <Modal show={viewModal}>
        <Modal.Header>
            <h1>Product Information</h1>
        </Modal.Header>
        <Modal.Body>
              <b>Tittle</b> <span>{filteredData?.tittle}</span>
        </Modal.Body>
        <Modal.Footer>
          <button onClick={() => setViewModal(false)}>close</button>
        </Modal.Footer>
      </Modal>

    </>
  )
}

export default Products