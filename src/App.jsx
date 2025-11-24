/** @format */

import './App.css';
import { useState } from 'react';

function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);

  function calculateBmi() {
    const h = height / 100;
    const result = (weight / (h * h)).toFixed(2);
    setBmi(result);
  }

  return (
    <div className='App'>
      <input
        type='number'
        placeholder='Weight in kg'
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <br />
      <br />
      <input
        type='number'
        placeholder='height in cm'
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <br />
      <br />
      <button onClick={calculateBmi}>Calculate BMI</button>
      {bmi && <h2>Your BMI is : {bmi}</h2>}
    </div>
  );
}

export default App;
