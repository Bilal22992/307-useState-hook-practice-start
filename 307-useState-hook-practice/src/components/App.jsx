import React , {useState} from "react";




function App() {


  let time = new Date().toLocaleTimeString();
console.log(time);

const [currentTime, setCurrentTime] = useState("0:00:00");

function updateTime() {
  let newTime = new Date().toLocaleTimeString();
  setCurrentTime(newTime);
  
}
 setInterval(updateTime, 1000);
  return (
    <div className="container">
      <h1>{currentTime}</h1>
      <button onClick={updateTime}>Get Time</button>
    </div>
  );
}

export default App;
