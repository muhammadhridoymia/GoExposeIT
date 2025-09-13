import React from 'react'
import { createContext ,useState} from 'react'

export const  MyContext = createContext();

function Provider({ children }) {
    const [category,setcategory]=useState("")
    return (
      <MyContext.Provider value={{category,setcategory}}>
        {children}
      </MyContext.Provider>
  )
}

export default Provider