import { useState } from "react"

export default function Batsman(){
    let[run, setRuns]=useState(0)
    const [runFour,setFour]=useState(0)
    const handleSingle = ()=>{
        const updateRun=run+1          //for this state set must be in let 
        setRuns(updateRun)
    }

    const handleFour = ()=>{
        setFour(runFour+1)
        setRuns(run+4)
    }
    const handleSix = ()=>{
        setRuns(run+6)
    }
    return(
        <div >
            <div className="batButton">
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button></div>
            
            <h4>Total Runs:  {run}</h4>
            <p><small>Count Four: {runFour}</small></p>
            
            
        </div>
    )
}