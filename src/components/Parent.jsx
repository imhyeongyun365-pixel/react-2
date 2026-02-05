import React , {useState} from 'react'
import Child from './Child'
const parent = () => {
    const colors = ["red", "blue","green"]

    const [index, setIndex]=useState(0)

    const changeColor=()=>{
        
    }
  return (
    <div>
        <Child color={color[0]}/>
        <button>색상번경</button>
    </div>
  )
}

export default parent