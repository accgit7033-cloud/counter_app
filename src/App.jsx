import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Button from "./button.jsx";

function App() {
  let [count, countfunction] = useState(0);

  function increment() {
    countfunction(count + 1);
  }

  function decrement() {
    if(count>=1){
      countfunction(count - 1);
    }else{
      alert('you need atlist number greter from 1')
    }
  }

  function reset() {
    countfunction(count = 0);
  }

  return (
    <div>
      <h1>counter app</h1>
      <h1>{count}</h1>
      <Button text="increment " func={increment} />
      <Button text="decrement " func={decrement} />
      <Button text="reset " func={reset} />
    </div>
  );
}


export default App;
