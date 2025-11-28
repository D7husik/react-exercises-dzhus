import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #007bff',
      borderRadius: '8px',
      textAlign: 'center',
      maxWidth: '300px'
    }}>
      <h2>Count: {count}</h2>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ margin: '5px', padding: '10px 20px' }}
      >
        +1
      </button>
      <button 
        onClick={() => setCount(0)}
        style={{ margin: '5px', padding: '10px 20px' }}
      >
        Reset
      </button>
    </div>
  );
}

export default Counter;