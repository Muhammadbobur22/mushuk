import React from 'react'
import Banner from './components/banner/Banner'

import icon1 from "./assets/icon1.png"
import icon3 from "./assets/icon3.png"
import icon4 from "./assets/icon4.png"
import icon5 from "./assets/icon5.png"
import icon6 from "./assets/icon6.png"
import icon7 from "./assets/icon7.png"
import Header from './components/header/Header'

import Cards from './components/cards/Cards'




const menu =[
  {
    img : icon1,
    title: "Dashboard"
  },
    {
    img : icon3,
    title: "Course"
  },
    {
    img : icon4,
    title: "Task"
  },
    {
    img : icon5,
    title: "Discussion"
  },
    {
    img : icon6,
    title: "Customer"
  },
    {
    img : icon7,
    title: "Settings"
  },
 
]
const cards = [
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSutsloCn8U7HKxOVRGNj3lHD4B5HDRTdV7cA&s",
    title: "Mushuk sotiladi !",
    comment: "narxi skidkada 100$",
  

  },
    {
    url: "https://static.vecteezy.com/system/resources/thumbnails/068/222/926/small/close-up-of-a-charming-ginger-kitten-with-big-blue-eyes-resting-on-a-soft-blanket-photo.jpg",
   title: "Mushuk sotiladi !",
    comment: "narxi skidkada 299$",
  

  },
    {
    url: "https://i.pinimg.com/736x/ae/e3/4d/aee34ddfd65c21d2696329a3a686a94c.jpg",
    title: "Mushuk sotiladi !",
    comment: "narxi skidkada 199$",


  },

   {
    url: "https://i.pinimg.com/originals/db/32/23/db32232ee849096679c32d3392a87694.jpg",
    title: "Mushuk sotiladi !",
    comment: "narxi skidkada 399$",
  

  },
    {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG48S8bpmc1cHeuQVedRA_unOq_dr1TvLECg&s",
   title: "Mushuk sotiladi !",
    comment: "narxi skidkada 129$",
  

  },
    {
    url: "https://i.pinimg.com/564x/7f/57/f5/7f57f598b59e8076f8ee1e80954256fc.jpg",
    title: "Mushuk sotiladi !",
    comment: "narxi skidkada 159$",


  },
   {
    url: "https://wallpapercave.com/wp/5dVsniU.jpg",
   title: "Mushuk sotiladi !",
    comment: "narxi skidkada 239$",
  

  },
    {
    url: "https://static.vecteezy.com/system/resources/thumbnails/050/393/628/small/cute-curious-gray-and-white-kitten-in-a-long-shot-photo.jpg",
    title: "Mushuk sotiladi !",
    comment: "narxi skidkada 189$",


  },
    
   {
    url: "https://i.pinimg.com/236x/47/55/34/475534dbb293d11d43ab1fb0749f0933.jpg",
   title: "Mushuk sotiladi !",
    comment: "narxi skidkada 555$",
  

  },
    {
    url: "https://m.media-amazon.com/images/I/61vEwCfFwvL.jpg",
    title: "Mushuk sotiladi !",
    comment: "narxi skidkada 199$",


  },
    
   {
    url: "https://i.pinimg.com/736x/10/26/2c/10262c0b978632f219819445b11939c0.jpg",
   title: "Mushuk sotiladi !",
    comment: "narxi skidkada 149$",
  

  },
    {
    url: "https://m.media-amazon.com/images/I/41i5vzY--rL._AC_UF894,1000_QL80_.jpg",
    title: "Mushuk sotiladi !",
    comment: "narxi skidkada 349$",


  },
  
]



const App = () => {
  return (
  
<div className="all">
  <Banner menu={[...menu]} />    
  <div className="header">
    <Header />   
    <Cards cards={[...cards]}/>
  </div>
</div>

  )
}

export default App
