import Component1 from "./Component1.jsx";
import { counterContext } from "../context/context.js";
import { useContext } from "react";

export default function Button() {
  const value = useContext(counterContext)
  return (
    <div>
      <button onClick={() => value.setCount((count) => count + 1)}><span><Component1 /></span>I am a button</button>
    </div>
  )
}
