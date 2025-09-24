
import { useEffect, useState } from "react"

function App() {
  let [count, setCount] = useState(0);
    useEffect(() => {
      setTimeout(() => {
        setCount ((count) => count + 1);
      }, 10000);
    });

  return(
    <>
    <h1>Count is : {count}</h1>
    </>
  )
}

export default App;
