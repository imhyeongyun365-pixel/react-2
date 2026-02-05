import React from "react"
import Counter from "./components/Counter"
import Exam2 from "./components/exam2"
import Exam3 from "./components/exam3"
function App() {
  const user = {
    name: 'Alice',
    age: 21
  }
  return (
    <div>
      <h2>useState 연습</h2>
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
