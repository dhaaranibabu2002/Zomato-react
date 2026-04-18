import React from 'react'
import './Footer.css'
// import { assets } from '../../assets/assets'
import image from '../../assets/image.png'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={image} alt="" />
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores autem libero debitis! Nulla illum magnam tempora commodi eveniet quis soluta. Voluptas soluta excepturi delectus esse voluptatibus voluptate in eveniet doloribus vel mollitia omnis, nam totam dolores iure velit deleniti eius error ex rem blanditiis repudiandae eos adipisci aut. Inventore, culpa.</p>
                <div className="footer-social-icons">
                    {/* <img src={assets.facebook_icon} alt="" /> */}
                    <i class="fa-brands fa-facebook-f"></i>
                    {/* <img src={assets.twitter-icon} alt="" /> */}
                    <i class="fa-brands fa-twitter"></i>
                    {/* <img src={assets.linkedin_icon} alt="" /> */}
                    <i class="fa-brands fa-linkedin"></i>
                </div>
            </div>

            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>
            </div>

            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+1-212-456-7890</li>
                    <li>contact@zomato.com</li>
                </ul>
            </div>
            <hr />
            <p className="footer-copyright">Copyright 2024 &copy; zomato.com - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer