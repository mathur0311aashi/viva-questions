import React, { createContext } from 'react'
// import { MyContext } from '../MyContext'
import Counter from './Counter'
import Parent from './Parent'

export const MyContext = createContext()

function App() {
    const data = "Hello"

  return (
    <MyContext.Provider value={data}>
      <div>
        <h1>Counter Application</h1>
        <Counter />
        <Parent />
      </div>
    {/* <div>MyContext</div> */}
    </MyContext.Provider>
  )
}

export default MyContext