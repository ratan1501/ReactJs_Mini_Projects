import React from 'react'
import { useState } from 'react'



const test = () => {
    
    const [candies, setCandies] = useState(0)
    const myFood = async () => {
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=pizza`)
        const jsonData = await get.json()
        // console.log(jsonData.meals[0].strMeal);
        console.log(jsonData.meals);
        
    }
  return (
    <div>
        <div>
            <button onClick={myFood}>API Test</button>
            <h1>I have {candies} candies</h1>
            <button onClick={()=> setCandies(candies + 1)}>Get Candies</button>
        </div>
    </div>
  )
}

export default test