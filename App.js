import React, { useState } from "react";

function CalculatorButton({ value, onClick }) {
  return (
    <button
      style={buttonStyle}
      onClick={() => onClick(value)}
    >
      {value}
    </button>
  );
}

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const calculateResult = () => {
    try {
      setInput(eval(input));
    } catch {
      setInput("Error");
    }
  };

  const clearInput = () => {
    setInput("");
  };

  return (
    <div style={containerStyle}>
      <h1>Calculator</h1>
      <input style={displayStyle} value={input} readOnly />

      <div style={gridStyle}>
        {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+"] 
          .map((item) => (
            <CalculatorButton
              key={item}
              value={item}
              onClick={handleClick}
            />
        ))}

        <button style={equalStyle} onClick={calculateResult}>
          =
        </button>

        <button style={clearStyle} onClick={clearInput}>
          Clear
        </button>
      </div>
    </div>
  );
}

const containerStyle = {
  textAlign: "center",
  marginTop: "50px"
};

const displayStyle = {
  width: "200px",
  height: "40px",
  fontSize: "20px",
  marginBottom: "10px",
  textAlign: "right"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 50px)",
  gap: "10px",
  justifyContent: "center"
};

const buttonStyle = {
  height: "50px",
  fontSize: "18px"
};

const equalStyle = {
  gridColumn: "span 2",
  height: "50px",
  backgroundColor: "lightgreen"
};

const clearStyle = {
  gridColumn: "span 2",
  height: "50px",
  backgroundColor: "salmon"
};

export default App;
