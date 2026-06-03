import React from 'react'
import "./Card.css"

export default function Card(props) {
  return (
    <div>
      <div className="card" style={{ overflow: "hidden" }}>
        <img src="https://imgs.search.brave.com/W7mhdrWrTUWicCK_PL2doKlmw9xU2UeivInP29iyWb8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c3ByaW5nYm9hcmQu/Y29tL2Jsb2cvd3At/Y29udGVudC91cGxv/YWRzLzIwMjIvMDYv/Y29kaW5nLnBuZw" alt="" width={233} style={{ border: "2px solid black" }} />
        <h1>{props.title}</h1>
        <p>{props.description}</p>
      </div>
    </div>
  )
}
