import React, { useState } from 'react'

export default function App() {

  const [name, setName] = useState("Dawa")
  const [form, setForm] = useState({})
  const handleClick = () => {
    alert("Hey I am clicked")
  }

  const handleChange = (e) => {
    // setName(e.target.value)
    setForm({ ...form, [e.target.name]: e.target.value })
    console.log(form)
  }

  // const handleMouseOver = () => {
  //   alert("Hey I am mouse over")
  // }
  return (
    <div>
      <div>
        <button onClick={handleClick}>Click me</button>
      </div>
      {/* <div className="red" onMouseOver={handleMouseOver}>
        I am a red div
      </div> */}
      <input type="email" name='email' value={form.email ? form.email : ""} onChange={handleChange} />
      <input type="number" name='phone' value={form.phone ? form.phone : ""} onChange={handleChange} />
    </div>
  )
}
