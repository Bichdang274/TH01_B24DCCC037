import React, { useState, useEffect } from 'react';

const colors = ['red', 'green', 'yellow'];

function TrafficLight() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % 3);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const handleClick = () => {
    setCurrent((prev) => (prev + 1) % 3);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h2>Đèn giao thông</h2>
      <div style={{ display: 'inline-block', padding: '20px', background: '#ddd', borderRadius: '10px' }}>
        {colors.map((color, index) => (
          <div
            key={color}
            style={{
              width: '60px',
              height: '60px',
              margin: '10px auto',
              borderRadius: '50%',
              backgroundColor: current === index ? color : '#555',
            }}
          />
        ))}
      </div>
      <br />
      <button onClick={handleClick} style={{ marginTop: '10px' }}>Chuyển đèn</button>
    </div>
  );
}

export default TrafficLight;
