import React from 'react'
import Home from './pages/Home/Home'
import { Route, Routes } from 'react-router-dom'
import FoodPage from './pages/Food/FoodPage'
import CartPage from './pages/Cart/CartPage'

export default function AppRoutes() {
  return (
    
        <Routes>
<Route path='/' element={<Home />} />
<Route path="/search/:searchTerm" element={<Home />} />
<Route path="/tag/:tag" element={<Home />} />
<Route path="/food/:id" element={<FoodPage />} />
<Route path="/cart" element={<CartPage />} />

        </Routes>
            

  )
}
