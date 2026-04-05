import React from 'react'
import {useState,useEffect} from "react"
import "./App.css"
const App = () => {

  const [inputs, setInputs] = useState([]);
  const [search, setSearch] = useState("");
   const [sortType, setSortType] = useState("");
  
   const processedData = inputs
  .filter((coin) => 
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
    )
  .sort((a,b) => {
       if (sortType === "marketCap") {
        return b.market_cap - a.market_cap;
      }
      if (sortType === "percentage") {
        return b.price_change_percentage_24h - a.price_change_percentage_24h;
      }
      return 0;
    });
  

  
  // Then Method
  function fetchWithThen(){
    fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false")
     .then((res) => res.json())
     .then((data) => {
      setInputs(data)
  })
   .catch((err) => console.log(err));
}

// ASYNC AND AWAIT
 async function getData(){
  try {
   const res = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false")
   const data = await res.json();
   setInputs(data);
  }catch(err){
    console.log(err);
  }
}

  useEffect(() => {
    getData();
  },[]);


  return (
    <div className="container">

    <div className='topSection'>
      <div className="inputSection">
        <input 
          type='text' 
          placeholder='Search By Name or Symbol'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
      />
      </div>
      <div className="buttonSection">
         <button onClick={() => setSortType("marketCap")}>Sort By Mkt Cap</button>
         <button onClick={() => setSortType("percentage")}>Sort By Percentage</button>
      </div>

    </div>

    <div className="tableSection">
      <table>
        {/* <thead>
          <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Symbol</th>
              <th>Price</th>
              <th>Volume</th>
              <th>Market Cap</th>
              <th>Percentage %</th>
          </tr>
          </thead> */}
          <tbody>
            {processedData.map((data) => (
              <tr key={data.id}>

                <td><img src={data.image} width="30" /></td>
                 <td>{data.name}</td> 
                 <td>{data.symbol}</td> 
                 <td>{data.current_price}</td> 
                 <td>{data.total_volume}</td> 
                 <td>{data.market_cap}</td> 
                 <td>{data.price_change_percentage_24h}</td> 
                
              </tr>
             
            ))}
            
          </tbody>

         
        

      </table>
    </div>

  </div>
  )
}

export default App
