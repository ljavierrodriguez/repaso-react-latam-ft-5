import React from 'react'
import { Link } from 'react-router'

const Menu = () => {
    return (
        <ul className="nav justify-content-center">
            <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/products/categoria/zapatos/subcategory/damas">Products</Link>
            </li>
        </ul>
    )
}

export default Menu