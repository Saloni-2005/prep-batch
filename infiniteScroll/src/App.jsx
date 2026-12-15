import { useState, useEffect, useRef } from "react";



export default function App() {
  const [products, setProducts] = useState([]);
  const [done, setDone] = useState(false); 
  const bottomRef = useRef(null);

  //  URL : "https://dummyjson.com/products?limit=10&skip=10"
  function loadMore() {
    // your code here
   
  }

  
  useEffect(() => {
    if (done ) return;

    const observer = new IntersectionObserver((entries) => {
      const isVisible = entries[0].isIntersecting;
     
      
    });

    observer.observe(bottomRef.current);
    return () => observer.disconnect();
  }, [products, done]);

  return (
    <div className="card">
      <h1>🛍️ Product Feed</h1>
      <p className="info">Items loaded: {products.length}</p>

      <ul className="list">
        {products.map((p, index) => (
          <li className="item" key={p.id}>
            <span className="num">{index + 1}</span>
            <img src={p.thumbnail} alt={p.title} />
            <div>
              <h3>{p.title}</h3>
              <p>${p.price}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="status" ref={bottomRef}>
        {done ? "🎉 You've seen it all!" : "Loading more..."}
      </p>
    </div>
  );
}


