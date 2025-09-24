import { Component } from "react";

class About extends Component{
    render() {
        return(
            <>
            <h3>This is Class Components</h3>
            <p>This is About Page!...</p>
            <h5>About Us : </h5>
            <p>{this.props.about}</p>
            </>
        )
    }
}
export default About;