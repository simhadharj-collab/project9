import React, { Children } from 'react'
import { createContext , useState } from 'react';
        export const MarksContext = createContext();
        export default function MarksProvider({children}) {
            const [marks, setMarks] = React.useState([]);
            function addMarks(student) {
                setMarks([...marks, student]);
            }
  return (
    <MarksContext.Provider value={{marks, addMarks}}>
        {children}
    </MarksContext.Provider>
  )
}
 