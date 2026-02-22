import { useState } from "react";

function Counter () {
    var [count,setCount]=useState(0);
    function increment () {
        setCount(count+1)
        console.log(count);
    }
    return (
        <>
        <button onClick={increment}>+</button>
        <label>Counter:{count}</label>
        <button onClick={()=>setCount(count-1)}>-</button>
        </>
    )
}
export default Counter;