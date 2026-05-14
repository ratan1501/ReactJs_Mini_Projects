import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const MealInfo = () => {
  const [info, setInfo] = useState();

  const { mealid } = useParams();

  const getInfo = async () => {
    const get = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`,
    );

    const jsonData = await get.json();

    console.log(jsonData);

    setInfo(jsonData.meals[0]);
  };

  useEffect(() => {
    getInfo();
  }, []);

  return (
    <div>
      {!info ? (
        "Loading your Recipe Detail"
      ) : (
        <div className="mealInfo">
          <img src={info.strMealThumb} />

          <div className="info">
            <h1>Recipe Detail</h1>

            <button>{info.strMeal}</button>

            <h3>Instructions</h3>

            <p>{info.strInstructions}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealInfo;
