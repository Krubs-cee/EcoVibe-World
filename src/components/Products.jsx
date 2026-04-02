import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Footer from './Footer'
import Mycarousel from './Mycarousel'

const Products = () => {

  // declaring state variables
    const[products,setProducts] = useState([])
    const[loading,setLoading] = useState("")
    const[error,setError] = useState("")

  // navigation
    const navigate = useNavigate()

  // image url
   const img_url = "https://manaseoryx.alwaysdata.net/static/images/"


    // function to retrieve products
    const Products = async ()=>{
      setLoading("pleas wait as we retrieve products...")
      try {
        const response = await axios.get("https://manaseoryx.alwaysdata.net/api/get_product_details")
        setProducts(response.data)
        setLoading("")
      } catch (error) {
        setError(error.message)
      }
    }

    // using useEffect to automatically retrieve products from database
    useEffect(()=>{
        Products()
    },[]);

  return (
    <div className='row'>
      <Mycarousel/>
      <h3 className='heading1'>Available products</h3>

      {/* binding */}
      {loading}
      {error}

      {/* Products card design */}

      {products.map((product)=>(

      <div className='col-md-3 justify-content-center mb-5'>
        <div className='card bg-transparent text-info border-light mt-2 p-4 card-custom'>
          <img className='product_img'src={img_url + product.product_photo} alt={product.product_photo} />

          {/* product deatils */}
          <div className='card-body custom-card'>
            <h5 className='mt-2'>{product.product_name}</h5>
            <p className='text-muted'>{product.product_description}</p>
            <b className='text-warning'>{product.product_cost} Yen</b><br />
            <button className='submit-buttons' onClick={()=>navigate("/makepayment",{state:{product}})}>Purchase now</button>
            
          </div>

        </div>

        

      </div>
      ))}
      <marquee direction="right" scrollamount="5">
        <img src="images/toshiba.jpg" width="100" height="70" alt="" />
        <img src="images/safaricom.jpg" width="100" height="70" alt="" />
        <img src="images/pepsi.jpg" width="100" height="70" alt="" />
        <img src="images/nissan.jpg" width="100" height="70" alt="" />
        <img src="images/muji.jpg" width="100" height="70" alt="" />
        <img src="images/kcb.jpg" width="100" height="70" alt="" />
        <img src="images/greenbelt.jpg" width="100" height="70" alt="" />
        <img src="images/fedex.jpg" width="100" height="70" alt="" />
        <img src="images/emirates.jpg" width="100" height="70" alt="" />
        <img src="images/co-operative.jpg" width="100" height="70" alt="" />
        <img src="images/absa.jpg" width="100" height="70" alt="" />
        <img src="images/kenyawildlifeservices.jpg" width="100" height="70" alt="" />
        <img src="images/kenyawildlifeservices2.jpg" width="100" height="70" alt="" />
      </marquee>
      <Footer/>
    </div>
  )
}

export default Products