
import Navbar from "./components/Navbar"
// import "./index.css"
import "./tasks/task.css"
import Nav from "./tasks/Nav"
import { useState } from "react"
import Login from "./tasks/Login"
const App=()=>{
    const [status,setStatus]=useState(false)
    return (
       <div id="app">
        {/* <Navbar/> */}
        <Nav setStatus={setStatus}/>
        {
            status?<Login setStatus={setStatus}/>:""
        }
       </div>
    )
}

export default App