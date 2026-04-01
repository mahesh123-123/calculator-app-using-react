import './App.css'
import Keypad from './keypad'
import { useState } from 'react'
function App(){
    let [input,setInput]=useState("")
    function handleclick(value){
        setInput(input+value)
    }
    function calculate(value){
        let outputVal=eval(input)
        setInput(outputVal)
    }
    function handleClear(){
        setInput("")
    }

    return (
        <div className="container">
            <h1>Calculator app using react</h1>
            <br/>
            <div className="calculator">
                <input type="text" value={input} className="output"></input>
                <Keypad handleclick={handleclick} handleClear={handleClear} calculate={calculate}></Keypad>
            </div>
        </div>
    )
}
export default App