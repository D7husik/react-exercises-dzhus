import { useState } from 'react'

function CourseDetails() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div style={{ padding: '20px' }}>
      <h3>Introduction to React</h3>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? 'Hide details' : 'Show details'}
      </button>
      {showDetails && (
        <p style={{ marginTop: '15px', padding: '10px', backgroundColor: '#2e2828ff' }}>
          This course covers React fundamentals including components, props, 
          state management, and hooks. Perfect for beginners!
        </p>
      )}
    </div>
  );
}

export default CourseDetails;