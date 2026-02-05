import React , {useRef,useState} from 'react'

const Counter2 = () => {
  
    const useRef = useRef(0)
    const clickCount = useRef(0)    
    const [text,setText]=useState("")

    const handleClick=()=>{
        clickCount.current+=1

        setText(`버튼이 ${clickCount.current}번 클릭함`)
    }
    const up=()=>{
        countRef.current+=1
        console.log(`현재의 카운트: ${countRef.current}`)

    }
    return (
    <div>
        <p>
            Text: {text}
        </p>
        <p>
            CountRef: {countRef.current}
        </p>
        <button onClick={handleClick}>handle click</button>
        <button onClick={up}>+1씩 증가</button>
    </div>
  )
}

export default Counter2