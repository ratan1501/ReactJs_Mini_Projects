import React from 'react'

const Mainpage = () => {

  const [data, setData] = useState()
  
  const myFood = async () => {
    const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=pizza`)
    console.log(get);
    
  }
  return (
    <div className='container'>
     <div className='searchBar'>
       <input type='text' placeholder='Enter Dishe'/>
      <button onClick={myFood}> Search </button> 
     </div>
     <div>
      
     </div>
    </div>
  )
}

export default Mainpage