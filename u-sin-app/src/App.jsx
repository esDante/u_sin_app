import { useState } from "react";
import "./App.css";

function App() {
  const [date, setDate] = useState("");

  return (
    <div className="container">
      <h3>Dzimšanas diena</h3>

      <input
        type="date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
      />
    </div>
  );
}

export default App
