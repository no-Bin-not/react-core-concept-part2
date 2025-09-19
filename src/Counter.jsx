import { useState } from "react"

export default function Counter(){
    const[count, setState] =useState(0)
    const handleCount = ()=>{
        setState(count+1)
    }
    return(
        <>
        <h3>Counted Result:  {count}</h3>
        <button onClick={handleCount}>Count</button>
        </>
    )
}