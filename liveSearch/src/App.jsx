import { useState } from "react";
import useDebounce from "./hooks/useDebounce";
import useFetch from "./hooks/useFetch";

//  TASK: Live product search
//  API: https://dummyjson.com/products/search?q=phone

export default function App() {
  // Step 3: Keep the input text in state (query)
  // Step 4: Debounce the query (1000 ms)

  // Step 5: Build the url from the debounced query, call useFetch

 

  return (
    <div className="card">
      <h1>🔍 Product Search</h1>
      <p className="info">Search!</p>
      <input className="search" placeholder="Search products..." onChange={(e)=>{setQuery(e.target.value)}}/>

      {/* status / results here */}
     
    </div>
  );
}

// Test twist: DevTools > Network > "Slow 3G", then type fast
