import React from 'react'
import Login from '../../reactRouting/pages/Login'

const Child = ({name}) => {
    console.log("Child");
    
  return (
    <div>{name}</div>
  )
}

export default React.memo(Child)