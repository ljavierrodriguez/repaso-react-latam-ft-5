import React, { useEffect } from 'react'
import Counter from '../components/Counter'
import Todos from '../components/Todos'
import useGlobalContext from '../hooks/useGlobalContext'

const Home = () => {

    const { count, setCount, store, dispatch } = useGlobalContext()

    useEffect(() => {
        console.log(store)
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

    return (
        <>
        <div>Home</div>
        <p>Counter: {count}</p>
        <Counter />
        <Todos />
        <ul>
            {
                store.todos.map((item) => {
                    return (
                        <li key={item.id}>{item.label}</li>
                    )
                })
            }
        </ul>
        </>
    )
}

export default Home