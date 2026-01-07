import './App.css';
import News from './components/News';
import { useState } from 'react';

function App() {
  // Create a State to store the selected category
  const [category,setCategory]=useState("general")
  return (
   <div className="App">
      <h1>News Application</h1>
      <button onClick={()=> setCategory("general")}>General News</button>
      <button onClick={()=>setCategory("technology")}>Technology</button>
      <button onClick={()=>setCategory("sports")}>Sports</button>
      <button onClick={()=>setCategory("science")}>Science</button>
      <News category={category}/>
   </div>
  );
}

export default App;