import './App.css'
import Hello from "./Hello";
import Greetings from "./Greetings";
import Eve from './Eve';
import Counter from './counter';
import Conditional from './Conditional';
import List from './List';
import Student from './Student';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './Navbar';
function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
<Route path="/home" element={<Greetings/>}></Route>
<Route path="/counter" element={<Counter/>}></Route>
<Route path="/eve" element={<Eve/>}></Route>
<Route path="/student" element={<Student/>}></Route>

    </Routes>


    </BrowserRouter>
    </>
  )
}
export default App;