import {Link} from "react-router-dom"

export default function Navbar(){
    return(
        <div>
            <link to="/Home">Home</link>
            <link to="/About">About</link>
            <link to="/Contact">Contact</link>
        </div>
    )
}