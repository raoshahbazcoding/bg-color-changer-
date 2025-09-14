import { useState } from "react"
import Button from "./Components/Button"

function App() {

    let [color , setcolor] = useState('')

  return (
<div className="h-screen" style={{backgroundColor : color}} >
    <h1 className="bg-red-500 text-white py-5 text-center text-2xl font-extrabold">
      Rao Shahabz
    </h1>
    <div className="flex gap-2 mt-2 justify-center" >
    

    <button onClick = {() => setcolor("red")} className='text-2xl px-8 py-2 rounded  bg-red-500 text-white'>Red</button>
    <button onClick = {() => setcolor("blue")} className='text-2xl px-8 py-2 rounded  bg-blue-500 text-white'>Blue</button>
    <button onClick = {() => setcolor("green")} className='text-2xl px-8 py-2 rounded  bg-green-500 text-white'>Green</button>
    <button onClick = {() => setcolor("orange")} className='text-2xl px-8 py-2 rounded  bg-orange-500 text-white'>Orange</button>
    <button onClick = {() => setcolor("yellow")} className='text-2xl px-8 py-2 rounded  bg-yellow-500 text-white'>Yellow</button>
    <button onClick = {() => setcolor("#7485c9")} className='text-2xl px-8 py-2 rounded  bg-blue-400 text-white'>Gray</button>
    </div>
</div>
  )
}

export default App
