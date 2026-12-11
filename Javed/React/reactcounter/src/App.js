import { useState } from 'react';
import './App.css';
import Navbar from './compoennts/Navbar';
import Card from './compoennts/Card';

function App() {
  const [count,setCount]=useState(5)

  return (
    <>
    <Navbar/>
    <div className='cards'>

    <Card title={"Card 1"} desc="its amazing"/>
    <Card title={"Card 2"}/>
    <Card title={"Card 3"}/>
    <Card title={"Card 4"}/>
    <Card title={"Card 5"}/>
    </div>
      <div className='counter'>
        <div>{count}</div>
        <button onClick={()=>setCount(count+1)}>Click me {count}</button>
      </div>
    </>
  );
}

export default App;
