import React from 'react'

const Counter = () => {
  const up=()=>{
    setCount(count+1)
  }
  const down=()=>{
    setCount(count-1)
  }  
  const reset=()=>{
    setCount(0)
  }  
    return (
    <div>
        <p>
            {count}
        </p>

        <button>-</button>
        <button>reset</button>
        <button onClick={up}>+</button>
    </div>
  )
}

export default Counter