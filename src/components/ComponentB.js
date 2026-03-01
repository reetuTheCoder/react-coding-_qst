
import ComponentC from './ComponentC'

const ComponentB = () => {
  return (
    <div style={{background:"lightblue", padding:"20px"}}>
        <h1>ComponentB</h1>
        <ComponentC/>
    </div>
  )
}

export default ComponentB