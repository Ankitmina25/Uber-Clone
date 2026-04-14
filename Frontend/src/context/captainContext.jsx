import React, { useState } from "react";
import { CaptainDataContext } from "./CaptainDataContext.jsx";

function CaptainContext({children}){
    const [captain,setCaptain]=useState(null);
    const [isLoading,setLoading]=useState(false);
    const [error,setError]=useState(null);
    const updateCaptain=(captain)=>{
        setCaptain(captain);
    }
    const value={
        captain,
        setCaptain,
        isLoading,
        setLoading,
        error,
        setError,
        updateCaptain,
    }
    
    return(
        <div>
           <CaptainDataContext.Provider value={value}>
            {children}
           </CaptainDataContext.Provider>
        </div>
    )
}
export default CaptainContext;
