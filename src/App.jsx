import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Component/Header.jsx'
import Search from './Component/Search.jsx'
import ColorSlider from './Component/ColorSlider.jsx'
import Offer from './Component/Offer.jsx'
import Flash from './Component/Flash.jsx'
import Footer from './Component/Footer.jsx'
import Jojo from './Component/Jojo.jsx'
import Products from './Component/Productsi.jsx'
import Attractive from './Component/Attractive.jsx'

function App() {
  
  return (
  <>
  
        
        <Header/>
        <Search/>
        <Offer/>
        <ColorSlider/>
        <Flash/>
        <Jojo/>
        <Products/> 
        <Attractive/>
        <Footer/>
        
    
  </>
  )
}

export default App
