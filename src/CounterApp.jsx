import React, { useState } from 'react';

const CounterApp = () => {
  const [counter, setCounter] = useState(0);

  // ========================================
  // MENSAJES .info .log .err
  // ========================================
  
  // Mensaje INFO al cargar la aplicación
  console.log('%c✅ INFO: CounterApp ha sido cargada exitosamente', 'color: #0066cc; font-size: 14px; font-weight: bold;');
  console.log('%c📝 LOG: Estado inicial del contador es 0', 'color: #00aa00; font-size: 14px;');

  const handleSumar = () => {
    const nuevoValor = counter + 1;
    setCounter(nuevoValor);
    
    // Mensaje LOG para incremento
    console.log(`%c📝 LOG: Contador incrementado de ${counter} a ${nuevoValor}`, 'color: #00aa00; font-size: 14px;');
    
    // Mensaje ERROR si llega a 5
    if (nuevoValor === 5) {
      console.error('%c❌ ERROR: El contador ha llegado a 5 - Límite recomendado alcanzado', 'color: #ff0000; font-size: 14px; font-weight: bold;');
    }
    
    // Mensaje ERROR CRÍTICO si llega a 10
    if (nuevoValor === 10) {
      console.error('%c❌ ERROR CRÍTICO: El contador ha llegado a 10 - Excede el límite de seguridad', 'color: #ff0000; font-size: 16px; font-weight: bold; background: #ffeeee;');
    }
  };

  const handleRestar = () => {
    const nuevoValor = counter - 1;
    setCounter(nuevoValor);
    
    // Mensaje LOG para decremento
    console.log(`%c📝 LOG: Contador decrementado de ${counter} a ${nuevoValor}`, 'color: #00aa00; font-size: 14px;');
    
    // Mensaje INFO si es negativo
    if (nuevoValor < 0) {
      console.log(`%cℹ️ INFO: El contador está en negativo (${nuevoValor})`, 'color: #0066cc; font-size: 14px;');
    }
  };

  const handleReset = () => {
    setCounter(0);
    
    // Mensajes LOG e INFO para reset
    console.log('%c📝 LOG: Contador reiniciado a 0', 'color: #00aa00; font-size: 14px;');
    console.log('%c✅ INFO: Estado del contador restablecido al valor inicial', 'color: #0066cc; font-size: 14px;');
  };

  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '50px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#333' }}>CounterApp con Mensajes en Consola</h1>
      <h2 style={{ fontSize: '48px', margin: '20px 0' }}>Valor: {counter}</h2>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={handleRestar} style={buttonStyle}>-1</button>
        <button onClick={handleReset} style={{...buttonStyle, backgroundColor: '#ff9800'}}>Reset</button>
        <button onClick={handleSumar} style={buttonStyle}>+1</button>
      </div>
      
      <div style={{ 
        marginTop: '40px', 
        padding: '20px', 
        backgroundColor: '#f5f5f5', 
        borderRadius: '10px',
        textAlign: 'left',
        maxWidth: '400px',
        margin: '40px auto 0'
      }}>
        <h3>📢 Mensajes en Consola:</h3>
        <p style={{ color: '#0066cc' }}>✅ .info - Información general (azul)</p>
        <p style={{ color: '#00aa00' }}>📝 .log - Registros de acciones (verde)</p>
        <p style={{ color: '#ff0000' }}>❌ .err - Errores y advertencias (rojo)</p>
        <hr />
        <p style={{ fontSize: '14px', color: '#666' }}>
          💡 <strong>Prueba:</strong> Abre la consola (F12) y usa los botones.
          <br/>⚠️ Al llegar a 5 o 10 verás mensajes de ERROR.
        </p>
      </div>
    </div>
  );
};

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '18px',
  backgroundColor: '#2196f3',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  transition: 'background-color 0.3s'
};

export default CounterApp;