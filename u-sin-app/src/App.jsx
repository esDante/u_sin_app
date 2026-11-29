import { useState } from "react";
import "./App.css";

function App() {
  const [date, setDate] = useState("");
  const [uSinNumbers, setUSinNumbers] = useState([]);
  
  const getNumerologyList = (a) => {
  	let tmp = a;
  	let list = [];
  	while (tmp > 9) {
  	   list.push(tmp);
  	   tmp = String(tmp)
	      .split("")
	      .reduce((total, digit) => total + Number(digit), 0);
  	}
  	list.push(tmp);
  	return list;
  }

  const handleDateChange = (event) => {
    const enteredDate = event.target.value;

    setDate(enteredDate);

    if (enteredDate) {
      const [year, month, day] = enteredDate.split("-").map(Number);
      setUSinNumbers([day, month, year]);
    } else {
      setUSinNumbers([]);
    }
  };

  const digits = uSinNumbers.join("").split("").map(Number);

  // Initial sum
  let sum = digits.reduce((total, digit) => total + digit, 0);

  // Store all sums  
  const sumList = getNumerologyList(sum);

  // Full list of numbers
  const fullList = [...uSinNumbers, ...sumList];
  const calculatedNumber = fullList[3] - 2 * (digits[0] || digits[1]);

  const sumList2 = getNumerologyList(calculatedNumber);

  const fullList2 = [...fullList, ...sumList2];

  return (
    <div className="container">
      <h3>Dzimšanas diena</h3>

      <input
        type="date"
        value={date}
        onChange={handleDateChange}
      />

      <p>uSinNumbers: {JSON.stringify(uSinNumbers)}</p>
      <p>Updated sumList: {JSON.stringify(sumList)}</p>
      <p>Updated uSinNumbers: {JSON.stringify(fullList2)}</p>
    </div>
  );
}

export default App
