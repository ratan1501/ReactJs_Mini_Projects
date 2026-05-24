import React from "react";
import Header from "./Components/Header";
import Filter from "./Components/Filter";
import TaskForm from "./Components/TaskForm";
import TaskItem from "./Components/TaskItem";
import Summery from "./Components/Summery";
// import Test from "./Components/Test"
import './index.css'

const App = () => {
  return (
    <div className="app-container">
      {/* <Test />  */}
      <Header />
      <TaskForm />
      <Filter />
      <TaskItem />
      <Summery />
    </div>
  );
};

export default App;
