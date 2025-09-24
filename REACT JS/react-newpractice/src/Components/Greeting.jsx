import Home from "./Home";


function Greeting(props) {
    return(
        <>
        <h1>Great Welcome to {props.fullname}</h1>
        <Home name = "Greeting from Ravin"/>
        </>
    )
}
export default Greeting;