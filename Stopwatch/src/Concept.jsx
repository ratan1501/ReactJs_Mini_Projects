// import React from 'react'
// import { useState, useEffect } from 'react'

// const App = () => {

//  const [time, setTime] = useState(0)
//  const [running, setRunning] = useState(false);

// //  pending concept
//  useEffect(()=> {
//   let interval;

//   if (running) {
//     interval = setInterval(() => {
//       setTime((prevTime) => prevTime + 10)
//       // console.log(interval);
//     }, 10);
//   } else if (!running) {
//     clearInterval(interval)
//   }
//   return () => clearInterval(interval)
//  }, [running])

//   return (
//     <>
//     <h1> Stopwatch</h1>
//     <div>
//       <span>{("0" + Math.floor((time / 60000) % 60))}:</span>
//       <span>{("0" + Math.floor((time / 1000) % 60))}:</span>
//       <span>{("0" + Math.floor((time / 10) % 100))}</span>
//     </div>
//     <div>
//       <button onClick={() => (setRunning(true))}>Start</button>
//       <button onClick={() => (setRunning(false))}>Stop</button>
//       <button onClick={()=> (setTime(0))}>Reset</button>
//     </div>
//     </>
//   )
// }

// export default App

import React, { useState } from "react";

const Concept = () => {
  const [count, setCount] = useState(0);
  // console.log(setcount );
  

  return (
    <>
      <div>
        <h1> Counter</h1>
        <h2>{count}</h2>
        <button onClick={() => {console.log("clicked"); setCount(old => old + 1)}}>Increment </button>
        <button onClick={() => (setCount(0))}>Reset </button>
      </div>
    </>
  );
};

export default Concept;
