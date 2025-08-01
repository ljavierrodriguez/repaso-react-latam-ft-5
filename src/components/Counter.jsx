import React, { useReducer } from 'react'
import { FaMinus, FaPlus } from 'react-icons/fa'
const initialValue = 0

const reducer = (state, action) => {
    switch(action.type){
        case 'INCREMENT':
            return state + 1
        case 'DECREMENT':
            return state - 1
        default: 
            return state
    }
}

const Counter = () => {

    const [count, dispatch] = useReducer(reducer, initialValue)

    return (
        <>
        <div>Counter: {count}</div>
        <button className='btn btn-primary btn-sm'
        onClick={() => dispatch({ type: 'INCREMENT' })}
        ><FaPlus /></button>

        <button className='btn btn-danger btn-sm'
        onClick={() => dispatch({ type: 'DECREMENT' })}
        ><FaMinus /></button>
        </>
    )
}

export default Counter