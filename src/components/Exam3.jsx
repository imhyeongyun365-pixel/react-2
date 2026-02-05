import React , {useState} from 'react'

const exam3 = () => {
    const [input, setInput]=useState('')
    const onChangeInput=(e)=>{
        setInput(e.target.value)
    }
    const onClickButton=()=>{

    }
    return (
    <div>
        <input type="text" value={input} onChange={onChangeInput} />
        <p>{input}</p>
        <button onClick={onClickButton}>클릭하면 글씨 사라짐</button>
    </div>
  )
}

export default exam3