import React , {useEffect,useState} from 'react'

const Child = ({color}) => {
  
    const [message, setMessage]=useState("색상이 번경되었습니다. red")

    useEffect(()=>{
        
    },[])
    return (
    <div>
        <h1>자식 요소</h1>
        <p>현재 색상 <strong style={{color}}>{color}</strong></p>
        <p>{message}</p>
    </div>
  )
}

export default Child