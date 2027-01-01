
import { useState } from 'react'
import Q1 from './questions/Q1'
import Q2 from './questions/Q2'
import Q3 from './questions/Q3'
import Q4 from './questions/Q4'
import Q5 from './questions/Q5'

export default function App() {

  const [activeQuestion, setActiveQuestion] = useState(1)

  const buttonStyle = (number) => ({
    padding: '8px 16px',
    marginRight: '8px',
    border: '1px solid #a31e34',
    borderRadius: '4px',
    cursor: 'pointer',
    backgroundColor: activeQuestion === number ? '#a31e34' : 'transparent',
    color: activeQuestion === number ? '#fff' : '#a31e34',
  })

  return (
    <div className="app">
      <h1>React Native Reflection</h1>

      <nav style={{ marginBottom: 24 }}>
        <button style={buttonStyle(1)} onClick={() => setActiveQuestion(1)}>Q1</button>
        <button style={buttonStyle(2)} onClick={() => setActiveQuestion(2)}>Q2</button>
        <button style={buttonStyle(3)} onClick={() => setActiveQuestion(3)}>Q3</button>
        <button style={buttonStyle(4)} onClick={() => setActiveQuestion(4)}>Q4</button>
        <button style={buttonStyle(5)} onClick={() => setActiveQuestion(5)}>Q5</button>
      </nav>
      {activeQuestion === 1 && <Q1 />}
      {activeQuestion === 2 && <Q2 />}
      {activeQuestion === 3 && <Q3 />}
      {activeQuestion === 4 && <Q4 />}
      {activeQuestion === 5 && <Q5 />}
    </div>
  )
}
  

