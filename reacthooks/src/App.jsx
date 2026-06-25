import React, { useEffect, useState } from 'react'
import Greeting from './Greeting';

export default function App() {
  //let name = "Anil";
  const[name, setName] = useState("Anil");
  const[color, setColor] = useState("Red");
  const[count, setCount] = useState(0);


  useEffect( ()=> {
    setTimeout(() => {
      setCount((count) => count + 1)
    }, 1000)
  })
  return (
    <div>
      <h1>Good evening {name}</h1>
      <Greeting name={name} color={color}/>
      <button onClick={() => setName("chandu")}>Click for Change</button>
      
      <button onClick={()=> setColor("Black")}>Click for color Change</button>

      <h2>The count is {count}!</h2>
      <button onClick={() => setCount(count + 1)}>Increase the count</button>

      <h2>The time Start now {count}!</h2>
    </div>
  )
}
