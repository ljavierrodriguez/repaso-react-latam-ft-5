import React from 'react'
import { useParams } from 'react-router'

const Product = () => {

    const params = useParams()

    console.log(params)
    console.log(params.category)
    console.log(params.subcategory)

    return (
        <div>Product</div>
    )
}

export default Product