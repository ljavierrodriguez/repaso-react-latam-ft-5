import { useContext } from "react";
import { StoreContext } from "../context/StoreProvider";

const useGlobalContext = () => useContext(StoreContext)

export default useGlobalContext