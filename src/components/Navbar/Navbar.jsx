import React, { useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom'
import search_icon from '../../assets/search_icon.png';
import { assets } from "../../assets/assets";



const Navbar = ({setShowLogin}) => {
  const [menu, setMenu] = useState("home");
  return (


    <div className='navbar'>
        <img src={logo} alt="" className='logo'/>
        <ul className='navbar-menu'>
          <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</Link>
          <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
          <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile-App</a>
          <a href='#footer' onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>Contact-Us</a>
        </ul>
        <div className='navbar-right'>
            <i class="fa-solid fa-magnifying-glass"></i>
            {/* <img src={assets.search_icon} alt="" /> */}
            {/* <i className="fa-solid fa-magnifying-glass-minus"></i> */}
          <div className='navbar-search-icon'>
            {/* <i class="bi bi-search"></i> */}
            <i class="fa-solid fa-cart-arrow-down"></i>
            <i class="bi bi-cart3"></i>
            {/* <i className="fa-solid fa-cart-shopping"></i> */}
            {/* <img src={assets.basket_icon} alt="" /> */}
          <div className='dot'></div>
        </div>
          <button onClick={()=>setShowLogin(true)}>sign in</button>
        </div>
    </div>
  )
}

export default Navbar 