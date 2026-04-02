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

          <section class="row">
            <div class="col-md-12">
                <nav className="navbar navbar-expand-md navbar-light nav">
                    <a href="#" class="navbar-brand">
                        <img src="images/logo.jpg" alt="" width="50px" height="50px" class="container-fluid"/>
                    </a>
                    {/* <-- collapsable button --> */}
                     <button class="navbar-toggler" data-bs-target="#navbarcollapse" data-bs-toggle="collapse">
                        <span class="navbar-toggler-icon"></span>
                     </button>
                      <div class="collapse navbar-collapse" id="navbarcollapse">.
                        <div class="navbar-nav">
                            <nav className='nav-bar'>
                              <Link to ="/" className='nav-button'>Products</Link>
                              <Link to ="/addproduct" className='nav-button'>Add Product</Link>
                              <Link to ="/signup" className='nav-button'>Accounts</Link>
                                 
                            </nav>
                        </div>
                    </div>
                </nav>
            </div>
        </section>   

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
