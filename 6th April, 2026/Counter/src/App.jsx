import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  
    const Increment = ()=>{
      setCount(count + 1)
    }
    
    
    const Decrement = ()=>{
      if(count===0){

        setCount(0)
      }else{
        setCount(count - 1)
      }
    }

    const Reset =()=>{
      setCount(0)
    }
  
  return (
    <div className="counter">
        <h1>Counter App</h1>
        <h3>Count: {count}</h3>
        <div className="buttons">
            <button onClick={Increment}>Increment + </button>
            <button onClick={Decrement}>Decrement - </button>
            <button onClick={Reset}>Reset !</button>
        </div>
    </div>
  )
}

export default App
