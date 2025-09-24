import { useState } from "react";
import Button from "./Button"
import About from "./Components/About"
import Contact from "./Components/Contact"
import Greeting from "./Components/Greeting";
import Home from "./Components/Home"

export default function App() {
  let name = "Ravin";
  let age = 22;
  let about="Ravin is a very Good Boy..."
  let [fullname, setName] = useState("Ravin Raj");
  let update = () => {
    setName("Ravin Raj S");
  }

  return(
    <>
      <h1>Welcome To React JS - {fullname} and your age is {age}!...</h1>
      <Button />
      <Home />
      <About about = {about}/>
      <Contact />
      <Greeting fullname = "Ram" age = {age}/>
      <button onClick={update}>Click Me!</button>
    </>
  )
}
