import React, { useState } from "react";

function App() {

  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>

      <h1>Counter App</h1>

      <h2>{count}</h2>

      <button onClick={increase}>+</button>

      <button onClick={decrease} style={{marginLeft:"10px"}}>-</button>

    </div>
  );
}

export default App;