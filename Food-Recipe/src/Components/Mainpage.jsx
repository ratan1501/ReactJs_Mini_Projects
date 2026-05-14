import React from "react";
import { useState } from "react";
import MealCard from "./MealCard";

const Mainpage = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState([]);

  const handleInput = (event) => {
    let handle = setSearch(event.target.value);
    // console.log(handle);
  };
  const myFood = async () => {
    const get = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`,
    );
    const jsonData = await get.json();
    console.log(jsonData.meals);
    setData(jsonData.meals);
    // console.log(get);
  };
  // console.log(data);

  return (
    <div className="container">
      <div className="searchBar">
        <input type="text" placeholder="Enter Dish" onChange={handleInput} />
        <button onClick={myFood}> Search </button>
      </div>
      <div>
        <MealCard detail={data} />

      </div>
    </div>
  );
};

export default Mainpage;
