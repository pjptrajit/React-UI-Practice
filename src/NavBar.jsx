import React from 'react'
import './App.css'
import { FaCartArrowDown } from "react-icons/fa";

function NavBar() {
  return (
    <>
        <div id='main-nav-bar'>
            <p id='logo'>Art Studio</p>
            <ul>
                <li ><a href="">Home</a></li>
                <li><a href="">About us</a></li>
                <li><a href="">Offer</a></li>
                <li><a href="">Blog</a></li>
                <li><a href="">Contact</a></li>
                <li><FaCartArrowDown/></li>
            </ul>
            
        </div>
        
    </>
  )
}

export default NavBar