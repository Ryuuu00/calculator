import { useState } from 'react';

function App() {
  const [display, setDisplay] = useState<string>("0");

  const handleButtonClick = (value: string) => {
    if (value === "=") {
      try {
        // Use a math library or custom logic instead of eval() for security
        setDisplay(eval(display).toString()); 
      } catch {
        setDisplay("Error");
      }
    } else if (value === "C") {
      setDisplay("0");
    } else {
      setDisplay(display === "0" ? value : display + value);
    }
  };

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        {/* You would map through your buttons here */}
        <button onClick={() => handleButtonClick("1")}>1</button>
        <button onClick={() => handleButtonClick("+")}>+</button>
        <button onClick={() => handleButtonClick("=")}>=</button>
      </div>
    </div>
  );
}