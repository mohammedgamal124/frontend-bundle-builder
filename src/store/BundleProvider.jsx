import {  useReducer } from "react";
import { BundleContext } from "./BundleContext";
import bundleReducer from "./bundleReducer";
import { initialState } from "./initialState";
import { useEffect   } from "react";
export default function BundleProvider({ children }){    
    const [state , dispatch] = useReducer(
        bundleReducer,
        initialState,
        () => ({
            ...initialState,
            currentStep: window.innerWidth < 768 ? null : 1,
          })
    );

    useEffect(()=>{
        const savedSystem = localStorage.getItem("bundle-system");
        if (savedSystem) {
            dispatch({
              type: "LOAD_SAVED_SYSTEM",
              payload: JSON.parse(savedSystem),
            });
          }
    },[])

    return(
        <BundleContext.Provider value={{state , dispatch }} >
            {   children }
        </BundleContext.Provider>
    )
}   