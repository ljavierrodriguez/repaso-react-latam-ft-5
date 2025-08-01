import React, { useEffect, useReducer, useState } from 'react'
import { FaTrash } from 'react-icons/fa'

const initialValue = []

const reducer = (state, action) => {
    switch (action.type) {
        case 'LOAD_TODO':
            return [...action.payload]
        case 'ADD_TODO':
            return [...state, action.payload]
        case 'DELETE_TODO':
            return [...state.filter((task, index) => index !== action.payload)]
        default:
            return state
    }
}

const Todos = () => {

    const [todos, dispatch] = useReducer(reducer, initialValue)
    const [task, setTask] = useState("")

    useEffect(() => {
        loadTodos()
    }, [])

    const loadTodos = async () => {
        try {
            const response = await fetch('http://localhost:3000/todos')
            const data = await response.json()
            console.log(data)
            dispatch({ type: 'LOAD_TODO', payload: data })
        } catch (error) {
            console.log(error.message)
        }
    }

    const addTask = () => {
        if (task !== '') {
            dispatch({ type: 'ADD_TODO', payload: task })
        }
    }

    const deleteTask = (index) => {
        dispatch({ type: 'DELETE_TODO', payload: index })
    }

    return (
        <div>
            <div className='input-group mb-3'>
                <input type="text" className='form-control' placeholder='Insert Task'
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />
                <button className="btn btn-primary btn-sm" onClick={addTask}>Add</button>
            </div>
            <ul>
                {
                    todos.map((item, index) => {
                        return (
                            <li key={item.id}>{item.label} <button className='btn btn-danger btn-sm'
                                onClick={() => deleteTask(index)}
                            ><FaTrash /></button></li>
                        )
                    })
                }
            </ul>
        </div>
    )
}

export default Todos