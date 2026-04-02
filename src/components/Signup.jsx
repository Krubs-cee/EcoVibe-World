import axios from 'axios'
import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'

const Signup = () => {

// declaring state variables
const[username,setUsername] = useState("")
const[email,setEmail] = useState("")
const[phone,setPhone] = useState("")
const[password,setPassword] = useState("")

// status messages
const [loading, setLoading] = useState("")
const [error,setError] = useState("")
const [success, setSuccess] = useState("")

  
// function to signup
const submitSignupDetails = async(e)=>{
  e.preventDefault()
  setLoading("Please wait...")
  try {
    const formData = new FormData();
    formData.append("username",username);
    formData.append("email",email);
    formData.append("phone",phone);
    formData.append("password",password);

    // adding base url
    const response = await axios.post("https://manaseoryx.alwaysdata.net/api/signup",formData);

    setSuccess(response.data.success)
    setLoading("")

    // reset value
    setPhone("")
    setUsername("")
    setPassword("")
    setEmail("")



  } catch (error) {
    setError(error)
  }
}

  return (
    <div className='row justify-content-center mb-5'>
    <div className='col-md-6 card bg-transparent text-info border-light m-2 p-4 card-custom'>
        <h1 className='heading1'>signup</h1>

        {/*Binding variables*/}
        {loading} <br />
        {error} <br />
        {success} <br />


        {/* signup form */}
        <form className='signup-form' onSubmit={submitSignupDetails}>
          <input type="text" placeholder='Enter username' className='form-control inputstyle' onChange={(e)=>setUsername(e.target.value)}/><br />
          <input type="email" placeholder='Enter email' className='form-control inputstyle' onChange={(e)=>setEmail(e.target.value)}/><br />
          <input type="tel" placeholder='Enter phone number' className='form-control inputstyle' onChange={(e)=>setPhone(e.target.value)}/><br />
          <input type="password" placeholder='Enter password' className='form-control inputstyle' onChange={(e)=>setPassword(e.target.value)}/><br />
          <input type="submit" value="Sign up" className='submit-buttons'/><br />

          {/* incase someone has an account */}
          <Link to = '/sigin'> Already have an account? Signin</Link>

        </form>
      </div>

      <div>
      </div>
  

      <Footer/>

    </div>
    
  )
}

export default Signup