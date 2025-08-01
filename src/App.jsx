import React from 'react'
import { Route, Routes } from 'react-router'
import Page404 from './pages/Page404'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Menu from './components/Menu'
import Product from './pages/Product'

const App = () => {
    return (
        <>
        <Menu />
        <Routes>
            {/* <Route path='/users/:id/edit' element={<EditUserForm />} /> */}
            <Route path='/products/categoria/:category/subcategory/:subcategory' element={<Product />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/about' element={<About />} />
            <Route path='/' element={<Home />} />
            <Route path='*' element={<Page404 />} />
        </Routes>
        </>
    )
}

export default App