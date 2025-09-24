import { useEffect, useState } from "react"

function App() {
  let [count, setCount] = useState(0);
  useEffect(()=>console.log("You Clicked!"),[count]);
  let inc = () => {
    setCount(count += 1);
  }

  let dec = () => {
    setCount(count -= 1);
  }

  let res = () => {
    count = 0;
    setCount(count);
  }
  return(
    <>
    <h1>Count is : {count}</h1>
    <button onClick={inc}>+</button>
    <button onClick={dec}>-</button>
    <button onClick={res}>Reset</button>
    </>
  )
}

export default App;