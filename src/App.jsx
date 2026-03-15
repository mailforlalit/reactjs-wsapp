import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Button from './Button.jsx'
import Counter from './Counter.jsx'

function App() {
  const [count, setCount] = useState(0)
  const[loggedIn, setLoggedIn] = useState(false)
  return (
    <div>
      <h1>Getting Started with ReactJS</h1>
      {loggedIn ? <Button /> : <Counter/>}
      
      <h1>Basic Buttons </h1>
      <p>Counter : {count}</p>
      <button color="green"
      onClick={() => setCount(count+1)}>Hit Me to increase Count</button> 
      <br/>
      <button color="red"
       onClick={() => setCount(count-1)}>Hit Me to decrease Count</button> 
    </div>
  )
}

export default App
