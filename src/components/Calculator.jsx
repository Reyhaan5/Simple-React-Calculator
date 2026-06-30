import { useState } from "react";
import "../App.css";
import Buttons from "./Buttons";
import Display from "./Display";

function Calculator() {
  const [display, setDisplay] = useState("0");

  function handleButtonClick(value) {
    // Clear
    if (value === "AC") {
      setDisplay("0");
    }

    // Delete last character
    else if (value === "DEL") {
      if (display.length === 1 || display === "Error") {
        setDisplay("0");
      } else {
        setDisplay(display.slice(0, -1));
      }
    }

    // Calculate result
    else if (value === "=") {
      try {
        const expression = display
          .replace(/X/g, "*")
          .replace(/÷/g, "/");

        setDisplay(eval(expression).toString());
      } catch {
        setDisplay("Error");
      }
    }

    // Percentage (simple implementation)
    else if (value === "%") {
      try {
        setDisplay((parseFloat(display) / 100).toString());
      } catch {
        setDisplay("Error");
      }
    }

    // Positive / Negative
    else if (value === "+/-") {
      if (display !== "0") {
        if (display.startsWith("-")) {
          setDisplay(display.slice(1));
        } else {
          setDisplay("-" + display);
        }
      }
    }

    // First input replaces the initial 0
    else if (display === "0") {
      setDisplay(value);
    }

    // Append everything else
    else {
      setDisplay(display + value);
    }
  }

  return (
    <div className="calculator">
      <h1>Calculator Application</h1>

      <div className="main-display">
        <Display value={display} />
      </div>

      <div className="buttons">
        <Buttons label="AC" type='danger' onClick={handleButtonClick} />
        <Buttons label="DEL" type='warning' onClick={handleButtonClick} />
        <Buttons label="%" onClick={handleButtonClick} />
        <Buttons label="÷" onClick={handleButtonClick} />

        <Buttons label="7" type='secondary' onClick={handleButtonClick} />
        <Buttons label="8" onClick={handleButtonClick} />
        <Buttons label="9" onClick={handleButtonClick} />
        <Buttons label="X" onClick={handleButtonClick} />

        <Buttons label="4" onClick={handleButtonClick} />
        <Buttons label="5" onClick={handleButtonClick} />
        <Buttons label="6" onClick={handleButtonClick} />
        <Buttons label="-" onClick={handleButtonClick} />

        <Buttons label="1" onClick={handleButtonClick} />
        <Buttons label="2" onClick={handleButtonClick} />
        <Buttons label="3" onClick={handleButtonClick} />
        <Buttons label="+" onClick={handleButtonClick} />

        <Buttons label="+/-" onClick={handleButtonClick} />
        <Buttons label="0" onClick={handleButtonClick} />
        <Buttons label="." onClick={handleButtonClick} />
        <Buttons label="=" type='success' onClick={handleButtonClick} />
      </div>
    </div>
  );
}

export default Calculator;