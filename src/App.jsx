import React, { useState } from 'react';
import './App.css';

function App() {
  const [pin, setPin] = useState('1234567890');
  const [input, setInput] = useState('');
  const [display, setDisplay] = useState('ENTER CODE');
  const [mode, setMode] = useState('NORMAL');

  const handleNumber = (num) => {
    let currentInput = input;
    if (['OPEN', 'LOCKED', 'INVALID CODE', 'CHANGE CODE SUCCESSFUL', 'CODE SHOULD BE 8 DIGITS', 'JUAN DELA CRUZ', 'CPEITEL3'].includes(display)) {
      currentInput = '';
    }
    
    const newInput = currentInput + num;
    setInput(newInput);
    setDisplay(newInput);
  };

  const handleEnter = () => {
    if (mode === 'NORMAL') {
      if (input === pin) {
        setDisplay('OPEN');
      } else {
        setDisplay('LOCKED');
      }
      setInput('');
    } 
    else if (mode === 'VERIFY_OLD') {
      if (input === pin) {
        setDisplay('ENTER NEW CODE');
        setMode('ENTER_NEW');
      } else {
        setDisplay('INVALID CODE');
      }
      setInput('');
    } 
    else if (mode === 'ENTER_NEW') {
      if (input.length >= 8) {
        setPin(input);
        setDisplay('CHANGE CODE SUCCESSFUL');
        setMode('NORMAL');
      } else {
        setDisplay('CODE SHOULD BE 8 DIGITS');
      }
      setInput('');
    }
  };

  const handleReset = () => {
    setInput('');
    setDisplay('ENTER CODE');
    setMode('NORMAL');
  };

  const handlePinFlow = () => {
    setMode('VERIFY_OLD');
    setDisplay('ENTER CURRENT CODE');
    setInput('');
  };

  return (
    <div className="app-container">
      <div className="keypad-container">
        <div className="display">{display}</div>
        <div className="grid">
          <button onClick={() => handleNumber('7')}>7</button>
          <button onClick={() => handleNumber('8')}>8</button>
          <button onClick={() => handleNumber('9')}>9</button>
          
          <button onClick={() => handleNumber('4')}>4</button>
          <button onClick={() => handleNumber('5')}>5</button>
          <button onClick={() => handleNumber('6')}>6</button>
          
          <button onClick={() => handleNumber('1')}>1</button>
          <button onClick={() => handleNumber('2')}>2</button>
          <button onClick={() => handleNumber('3')}>3</button>
          
          <button onClick={handleReset}>RESET</button>
          <button onClick={() => handleNumber('0')}>0</button>
          <button onClick={handleEnter}>ENTER</button>
          
          <button onClick={() => setDisplay('MARCUS NOEL L. CAPULONG')}>NAME</button>
          <button onClick={() => setDisplay('CPEITEL3')}>SUBJ</button>
          <button onClick={handlePinFlow}>PIN</button>
        </div>
      </div>
    </div>
  );
}

export default App;