import { useState } from 'react'

function Button(props) {
    const [count, setCount] = useState(0)

    return (
        <div>
            <h1>Buttons from Component </h1>
            <button style={{ backgroundColor: props.color }} 
                onClick={() => setCount(count+1)} >{props.name}</button>
        </div>
    )
}

export default Button;