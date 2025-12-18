// Calculator.jsx
import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperator = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operator) {
      const result = calculate(previousValue, inputValue, operator);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const calculate = (firstValue, secondValue, operator) => {
    switch (operator) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '%':
        return firstValue % secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (operator && previousValue !== null) {
      const result = calculate(previousValue, inputValue, operator);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleToggleSign = () => {
    const newValue = parseFloat(display) * -1;
    setDisplay(String(newValue));
  };

  const handleSquareRoot = () => {
    const value = parseFloat(display);
    if (value >= 0) {
      setDisplay(String(Math.sqrt(value)));
    }
  };

  const handleSquare = () => {
    const value = parseFloat(display);
    setDisplay(String(value * value));
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="calculator-header">
          <h2>Calculator</h2>
          <div className="theme-toggle">
            <span className="theme-dot"></span>
            <span className="theme-dot"></span>
            <span className="theme-dot"></span>
          </div>
        </div>
        
        <div className="display">
          <div className="previous-operation">
            {previousValue} {operator}
          </div>
          <div className="current-operation">{display}</div>
        </div>

        <div className="keypad">
          <div className="row">
            <button className="btn function" onClick={handleClear}>C</button>
            <button className="btn function" onClick={handleBackspace}>⌫</button>
            <button className="btn function" onClick={handleSquareRoot}>√</button>
            <button className="btn operator" onClick={() => handleOperator('÷')}>÷</button>
          </div>
          
          <div className="row">
            <button className="btn number" onClick={() => handleNumber(7)}>7</button>
            <button className="btn number" onClick={() => handleNumber(8)}>8</button>
            <button className="btn number" onClick={() => handleNumber(9)}>9</button>
            <button className="btn operator" onClick={() => handleOperator('×')}>×</button>
          </div>
          
          <div className="row">
            <button className="btn number" onClick={() => handleNumber(4)}>4</button>
            <button className="btn number" onClick={() => handleNumber(5)}>5</button>
            <button className="btn number" onClick={() => handleNumber(6)}>6</button>
            <button className="btn operator" onClick={() => handleOperator('-')}>-</button>
          </div>
          
          <div className="row">
            <button className="btn number" onClick={() => handleNumber(1)}>1</button>
            <button className="btn number" onClick={() => handleNumber(2)}>2</button>
            <button className="btn number" onClick={() => handleNumber(3)}>3</button>
            <button className="btn operator" onClick={() => handleOperator('+')}>+</button>
          </div>
          
          <div className="row">
            <button className="btn number" onClick={handleToggleSign}>±</button>
            <button className="btn number" onClick={() => handleNumber(0)}>0</button>
            <button className="btn number" onClick={handleDecimal}>.</button>
            <button className="btn equals" onClick={handleEquals}>=</button>
          </div>

          <div className="row">
            <button className="btn function wide" onClick={handleSquare}>x²</button>
            <button className="btn operator" onClick={() => handleOperator('%')}>%</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;