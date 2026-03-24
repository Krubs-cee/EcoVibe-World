import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import { useLocation } from 'react-router-dom'
import axios from 'axios';


const Mpesapayment = () => {

  // declairing state variables
  const {product} = useLocation().state || {};
  const [phone,setPhone] = useState("")
  const [messages,setMessages] = useState("")
  const [error,setError] = useState("")

  // image url
  const img_url = "https://manaseoryx.alwaysdata.net/static/images/"

  // function for mpesa payment
  const handleSubmit = async(e)=>{
    e.preventDefault()
    setMessages("Please wait as we process transaction")
    try {
      //retrieving user and product details for submission
      const formData = new FormData()
      formData.append("phone")
      formData.append("amount", product.product_cost)

      // adding base url for mpesa request
     const response = await axios.post("https://modcom2026.alwaysdata.net/api/mpesa_payment",formData)
      setMessages(response.data.message) 
      

    } catch (error) {
      setError(error.message)
    }
  }

  useEffect(()=>{
    console.log(product)
  },[])

  return (
     <div className='row justify-content-center p-2'>
      <h3>LIPA NA MPESA</h3>

      {/* binding */}
      {messages}
      {error}

      {/* makepayment body */}
      <div className='card bg-transparent border-light text-info col-md-6'>
        <img src={img_url + product.product_photo} alt={product.product_photo} />
        <p>Product Name:{product.product_name}</p>
        <p>Product Cost: {product.product_cost}</p>

        {/* mpesa payment form */}
        <form action="" onSubmit={handleSubmit}>
          <label>Phone Number</label>
          <input 
          type="tel" 
          placeholder='Enter Phone number'
          className='form-control'
          onChange={(e)=>setPhone(e.target.value)}
          /> <br />
          <button className='submit-buttons'>Make payment</button>
          <br /><br />
        </form>
      </div>



     </div>
  )
}

export default Mpesapayment