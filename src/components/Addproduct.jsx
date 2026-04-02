import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'

const Addproduct = () => {
  // declaring state variables
  const[product_name, setProductName]= useState('')
  const[product_cost, setProductCost]= useState('')
  const[product_description, setProductDescription]= useState('')
  const[product_photo, setProductPhoto]= useState('')

  // status messages
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")


  // function to add product
  const handleSubmit = async (e)=>{
    e.preventDefault();
    setLoading("please wait...")
    try {
      // retrieve product details
      const formData = new FormData();
      formData.append("product_name",product_name)
      formData.append("product_cost",product_cost)
      formData.append("product_description",product_description)
      formData.append("product_photo",product_photo)

      // posting data to base url(api)
      const response = await axios.post("https://manaseoryx.alwaysdata.net/api/add_product", formData)
      
      setLoading("")
      setSuccess(response.data.success)


    }catch (errror){
      setError(error.message)
    }
    
  }


  return (
    <div className='row justify-content-center p-2 mb-5'>
      <nav>
        <Link to="/" className='nav-button'>GET ALL PRODUCTS</Link>
      </nav>
      {error}
      {success}
      {loading}
      <h4>Add your own products products here</h4>
      <div className='col-md-6 card bg-transparent text-info border-light m-2 p-4 card-custom'>
        
        <h3 className='heading1'>Uploading products</h3>
        {/* Add products form */}
        <form onSubmit={handleSubmit}>
          <input 
           type="text" 
           placeholder='Product_name' 
           className='form-control'
           value={product_name}
           onChange={(e)=>setProductName(e.target.value)}
           required 
           />
          <br />

          <input 
           type="number" 
           placeholder='Product_cost' 
           className='form-control'
           value={product_cost} 
           onChange={(e)=>setProductCost(e.target.value)}
           required
           />
          <br />

          <textarea 
            name="Product_description" 
            id="" placeholder='Product_description' 
            className='form-control'
            value={product_description}
            onChange={(e)=>setProductDescription(e.target.value)}
            required
          ></textarea>
          <br /><br />

          <label htmlFor="">
            <p>Product photo</p>
            <input 
            type="file" 
            placeholder='Product_image'
            className='form-control'
            accept="image/*"
            onChange={(e)=>setProductPhoto(e.target.files[0])}
            required
            />
            <br /><br />
          </label>
          
          <input 
           type="submit" 
           value="Upload product" 
           className='submit-buttons' 
          /> <br />

        </form>
      </div>
      <Footer/>
    </div>
  )
}

export default Addproduct