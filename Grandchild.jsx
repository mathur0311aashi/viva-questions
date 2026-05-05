import React, { useContext } from 'react'
import { MyContext } from './MyContext'

function Grandchild() {
  const data = useContext(MyContext)

  return (
    <div>
      <h4>Grandchild Component</h4>
      <p>{data}</p>
    </div>
  )
}

export default Grandchild