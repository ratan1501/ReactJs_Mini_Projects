// import { useState } from 'react'
// import './App.css'
import Mainpage from './Components/Mainpage'
// import Test from './Components/Test'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import MealInfo from './Components/MealInfo'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Mainpage/>}/>
        <Route path='/:mealid' element={<MealInfo/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
