import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Contact from './pages/Contact'
import {Routes,Route} from 'react-router-dom'
function App() {


  return (
   <>
     <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Contact' element={<Contact/>}/>
     </Routes>
   </>
  )
}

export default App
