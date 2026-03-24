import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import{BrowserRouter as Router, Routes, Route, Link}from 'react-router-dom'
import Signup from './components/Signup';
import Siginin from './components/Siginin';
import Mpesapayment from './components/Mpesapayment';
import Products from './components/Products';
import Addproduct from './components/Addproduct';


function App() {
  return (
    <Router>
    <div className="App">
          <div className='App-header'>
            <h1 className='heading1'>EcoVibe World</h1> <br /><br />
          </div>

          <nav className='nav-bar'>
            <Link to ="/signup" className='nav-button'>Signup</Link>
            <Link to ="/signin" className='nav-button'>Signin</Link>
            <Link to ="/addproduct" className='nav-button'>Add Product</Link>
            <Link to ="/" className='nav-button'>Products</Link>
          </nav>

          <Routes>
            <Route path='/signup' element = {<Signup/>}/>
            <Route path='/signin' element = {<Siginin/>}/>
            <Route path='/makepayment' element = {<Mpesapayment/>}/>
            <Route path='/' element = {<Products/>}/>
            <Route path='/addproduct' element = {<Addproduct/>}/>
          </Routes>
    </div>
    </Router>
  );
}



export default App;
