import React, { useState } from "react";
import "../random.css"

function GenerateRandomNumber() {
    var [number, setNumber] = useState(0)
    var [count, setCount] = useState(0)
    var [msg, setMsg] = useState("No number generated yet")

    function generate() {
        setMsg("")
        setNumber(Math.floor(Math.random() * 100))
        setCount(count + 1)       
    }
     function reset() {    
        debugger  
        setCount(0)
        setMsg("Start generate again!")  
        setNumber(0)       
    }
    return (
        <div className="container">
            <div className="main-container">
                <h1>Range Randomizer</h1>
                <h1>{number}</h1>
                {count == 0 && (<p>{msg}</p>)}
                <div className="btn-container">
                    <button onClick={generate}>Generate</button>
                    <button onClick={reset}>Reset</button>
                </div>

            </div>
        </div>

    )
}

export default GenerateRandomNumber