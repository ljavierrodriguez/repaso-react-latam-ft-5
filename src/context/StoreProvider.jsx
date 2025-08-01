import { createContext, useReducer, useState } from "react";
import { initialValue, storeReducer } from "../store";

export const StoreContext = createContext()

export const StoreProvider = ({ children }) => {

    const [count, setCount] = useState(0)

    const [store, dispatch] = useReducer(storeReducer, initialValue)

    return (
        <StoreContext.Provider value={{ count, setCount, store, dispatch }}>
            {children}
        </StoreContext.Provider>
    )
}