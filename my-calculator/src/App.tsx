import { useState } from 'react';
import './App.css';

// --- 1. INTERFACES (The Blueprint) ---
interface ButtonProps {
  label: string;
  onClick: (val: string) => void;
  className?: string;
}

// --- 2. CHILD COMPONENTS ---
const Display = ({ value }: { value: string }) => (
  <div className="display">{value}</div>
);

const Button = ({ label, onClick, className }: ButtonProps) => (
  <button className={`btn ${className}`} onClick={() => onClick(label)}>
    {label}
  </button>
);

// --- 3. MAIN APP (The Logic) ---
export default function App() {
  const [currentValue, setCurrentValue] = useState<string>("0");
  const [operator, setOperator] = useState<string | null>(null);
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [overwrite, setOverwrite] = useState<boolean>(false);

  const calculate = (a: number, b: number, op: string): string => {
    switch (op) {
      case "+": return (a + b).toString();
      case "-": return (a - b).toString();
      case "*": return (a * b).toString();
      case "/": return b === 0 ? "Error" : (a / b).toString();
      default: return b.toString();
    }
  };

  const handleInput = (val: string) => {
    if (val === "AC") {
      setCurrentValue("0");
      setOperator(null);
      setPreviousValue(null);
    } 
    else if (["+", "-", "*", "/"].includes(val)) {
      setOperator(val);
      setPreviousValue(currentValue);
      setOverwrite(true);
    } 
    else if (val === "=") {
      if (operator && previousValue) {
        const result = calculate(parseFloat(previousValue), parseFloat(currentValue), operator);
        setCurrentValue(result);
        setOperator(null);
        setPreviousValue(null);
        setOverwrite(true);
      }
    } 
    else {
      // Numbers and decimal point
      if (overwrite || currentValue === "0") {
        setCurrentValue(val);
        setOverwrite(false);
      } else {
        setCurrentValue(currentValue + val);
      }
    }
  };

  return (
    <div className="calculator-container">
      <Display value={currentValue} />
      <div className="button-grid">
        <Button label="AC" onClick={handleInput} className="span-two" />
        <Button label="/" onClick={handleInput} className="op" />
        <Button label="*" onClick={handleInput} className="op" />
        {["7", "8", "9", "-", "4", "5", "6", "+", "1", "2", "3"].map(l => (
          <Button key={l} label={l} onClick={handleInput} className={isNaN(Number(l)) ? "op" : ""} />
        ))}
        <Button label="=" onClick={handleInput} className="span-two op" />
        <Button label="0" onClick={handleInput} />
        <Button label="." onClick={handleInput} />
      </div>
    </div>
  );
}