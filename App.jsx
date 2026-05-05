import React, { createContext } from 'react'
// import { useContext } from 'react'
import Counter from './components/Counter'
import { MyContext } from './components/MyContext'
import Parent from './components/Parent'

function App(){
  const data = "Hello"

  return(
    <MyContext.Provider value={data}>
      <div style={{textAlign: "center"}}>
        <h1>Counter Application</h1>
        <Counter />
      <Parent />
      </div>
    </MyContext.Provider>
  )
}
export default App