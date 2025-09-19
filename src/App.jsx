
import './App.css'
import Counter from './Counter';
import Batsman from './Batsman'


function App() {

  function handleClick(){
    alert('I am clicked')
  }

  const doAddition=(a,b)=>{
    const result=a+b;
    alert(`The Total: ${result}`)
    // return result;
  }

  return (
    <>

      <h1>Vite + React</h1>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={()=>doAddition(5,6)}>Do Sum</button>
      <hr />

      <Counter></Counter>
      <br /><br /><hr />
      <h3>A new design for Batsman Component</h3>
      <Batsman></Batsman>
    </>
  )
}

export default App
