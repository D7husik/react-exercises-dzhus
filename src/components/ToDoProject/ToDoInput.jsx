import { useState } from 'react'

function TodoInput({ onAdd }) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim()) {
      onAdd(input);
      setInput('');
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input 
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
        placeholder="Enter a todo..."
        style={{ padding: '10px', width: '250px' }}
      />
      <button onClick={handleAdd} style={{ padding: '10px 20px', marginLeft: '10px' }}>
        Add
      </button>
    </div>
  );
}

export default TodoInput;