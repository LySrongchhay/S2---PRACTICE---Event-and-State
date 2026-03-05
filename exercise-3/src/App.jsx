import React from "react";
import { useState } from "react";
import { use } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');
  const [color, setColor] = useState('');

  /* You will need some function to handle the key pressed and button events */
  const isNumber = (value) => {
    if (value.trim() === "") {
      return false;
    }

    if(isNaN(value)) {
      return false;
    } else {
      return true;
    }
  }

  const onA = (e) => {
    setA(e.target.value);
  }

  const onB = (e) => {
    setB(e.target.value);
  }

  const sum = () => {
    if(isNumber(a) && isNumber(b)){
      const sum = Number(a) + Number(b);
      setResult(sum);
      setColor('');
    }else {
      setResult('A and B shall be number!');
      setColor('error');
  
    }

  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input className={color} value={result} disabled />
      <button onClick={sum}>Compute</button>
    </main>
  );
}

export default App;
