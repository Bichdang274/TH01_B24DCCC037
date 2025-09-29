import React, { useState } from 'react';

function TextCounter() {
  const [text, setText] = useState('');
  const maxLength = 100;
  const isOverLimit = text.length > maxLength;

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', fontFamily: 'Arial' }}>
      <h2>Bộ đếm ký tự</h2>
      <input
        type="text"
        placeholder="Nhập văn bản..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: '100%', padding: '10px' }}
      />
      <p style={{ color: isOverLimit ? 'red' : 'black' }}>
        Số ký tự: {text.length}
      </p>
      {isOverLimit && <p style={{ color: 'red' }}>⚠️ Vượt quá 100 ký tự!</p>}
    </div>
  );
}

export default TextCounter;
