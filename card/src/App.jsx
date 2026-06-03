import { useEffect, useState } from "react";


export default function App() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      let a = await fetch("https://jsonplaceholder.typicode.com/posts");
      let data = await a.json();
      setCards(data);
      console.log(data);
    };

    fetchData();
  }, []);
  return (
    <div className="container">
      {cards.map((card) => {
        return <div key={card.id} className="card">
          <h1>{card.title}</h1>
          <p>{card.body}</p>
        </div>
      })}
    </div>
  )
}
