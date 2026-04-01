function Keypad({handleclick,handleClear,calculate}){
    return(
        <div className="keypad">
            <div className="row">
                <button className="digit" onClick={()=>{handleclick("7")}}>7</button>
                <button className="digit"  onClick={()=>{handleclick("8")}}>8</button>
                <button className="digit"  onClick={()=>{handleclick("9")}}>9</button>
                <button className="operator"  onClick={()=>{handleclick("/")}}>/</button>
            </div>
              <div className="row">
                <button className="digit"  onClick={()=>{handleclick("4")}}>4</button>
                <button className="digit"  onClick={()=>{handleclick("5")}}>5</button>
                <button className="digit"  onClick={()=>{handleclick("6")}}>6</button>
                <button className="operator"  onClick={()=>{handleclick("*")}}>*</button>
            </div>
              <div className="row">
                <button className="digit"  onClick={()=>{handleclick("1")}}>1</button>
                <button className="digit"  onClick={()=>{handleclick("2")}}>2</button>
                <button className="digit"  onClick={()=>{handleclick("3")}}>3</button>
                <button className="operator"  onClick={()=>{handleclick("-")}}>-</button>
            </div>
              <div className="row">
                <button className="digit"  onClick={()=>{handleclick("0")}}>0</button>
                <button className="func-key" onClick={()=>{calculate()}}>=</button>
                <button className="func-key" onClick={()=>{handleClear()}}>C</button>
                <button className="operator"  onClick={()=>{handleclick("+")}}>+</button>
            </div>
        </div>
    )
}
export default Keypad