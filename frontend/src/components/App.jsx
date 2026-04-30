import { useState } from "react";
import "../css/App.css";
import Home from "./Home.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Home></Home>
    </>
  );
}

export default App;
