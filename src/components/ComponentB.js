import React from 'react'
import ComponentC from './ComponentC'

const ComponentB = ({user}) => {
  return (
    <div style={{background:"lightblue", padding:"20px"}}>
        <h1>ComponentB</h1>
        <ComponentC user={user}/>
    </div>
  )
}

export default ComponentB