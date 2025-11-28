import { useState } from 'react'

function LivePreview() {
  const [text, setText] = useState('');

  return (
    <div style={{ padding: '20px' }}>
      <input 
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        style={{ padding: '10px', width: '300px' }}
      />
      <p>You typed: {text || 'nothing yet...'}</p>
    </div>
  );
}

export default LivePreview;