import React, { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('Chargement...');

  useEffect(() => {
    fetch('http://localhost:3000') // ⚡ En prod, on utilisera un proxy interne Docker
      .then(res => res.text())
      .then(setMessage)
      .catch(err => setMessage('❌ Erreur de connexion à l’API'));
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>🌐 Frontend React</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
