import { useState } from 'react'
import Todos from './templates/Todo.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Todos />
    </>
  )
}

export default App
