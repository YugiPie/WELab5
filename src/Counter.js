import React, { useState } from 'react';

function Counter() {

  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>My Counter</h1>
      
      <p>The current number is: <strong>{count}</strong></p>

      <button onClick={() => setCount(count + 1)}>
        Add 1
      </button>

      <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>
        Subtract 1
      </button>
    </div>
  );
}

export default Counter;