import React from 'react'

const Child = ({data}) => {
    console.log("CHild");
    
  return (
    <div>
        <h1>Child</h1>
        <button onClick={data}>Delete</button>
    </div>
  )
}

export default React.memo(Child)