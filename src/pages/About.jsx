import React from 'react'
import useGlobalContext from '../hooks/useGlobalContext'

const About = () => {

    const { store, dispatch} = useGlobalContext()

    return (
        <>
        <div>About</div>
        <p>{store.users[0].name}</p>
        </>
    )
}

export default About