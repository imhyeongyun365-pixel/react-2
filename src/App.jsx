import React , {useState} from "react"
import Counter from "./components/Counter"
import Counter2 from "./components/Counter2"
import Exam2 from "./components/exam2"
import Exam3 from "./components/exam3"
import InputFocus from "./components/inputFocus"
import LiftCycle from "./components/LiftCycle"
function App() {
  const [state,setState]= useState(true)
  const user = {
    name: 'Alice',
    age: 21
  }
  return (
    <div>
      <h2>useState 연습 , useRef연습</h2>
      <button onClick={()=>setState(true)}>마운트</button>
      <button onClick={()=>setState(false)}>언마운트</button>
      {state &&
      <LiftCycle/>
      }
      <hr/>
      <Counter2/>
      <hr/>
      <Exam3/>
      <hr/>
      <Exam2 />
      <hr/>
      <Exam1 {...user}/>
      <Counter/>
    </div>
  )
}

export default App
