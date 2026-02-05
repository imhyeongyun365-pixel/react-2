import React , {useState} from 'react'
import Child from './Child'
const parent = () => {
    const colors = ["red", "blue","green"]

    const [index, setIndex]=useState(0)

    const changeColor=()=>{
        // let next = index+1
        // if(next===colors.length) {
        //     next=0
        // }
        // setIndex(next)
        setIndex((prey)=>(prev+1)%colors.length)
    }
  return (
    <div>
        <Child color={colors[index]}/>
        <button onClick={changeColor}>색상번경</button>
    </div>
  )
}

export default parent