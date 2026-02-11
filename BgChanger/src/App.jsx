import React, { useState } from 'react'

const App = () => {
    const [color, setcolor] = useState(" ")

  return (
    
    <div className='w-full h-screen duration-200'
     style={{backgroundColor:color}}>

      <div className='fixed flex flex-wrap justify-center 
      bottom-12 inset-x-0 px-9'> 
      <div className='flex flex-wrap justify-center gap-3 shadow-lg
       bg-white rounded-2xl px-3 py-2 '>

      <button 
      onClick={()=>setcolor ("red")}
      className='outline-none px-4 py-1 rounded-full text-white shadow-lg '
        style={{backgroundColor:"red"}}
        >
        Red</button>

        <button onClick={()=>setcolor("Green")}
      className='outline-none px-4 py-1 rounded-full text-white shadow-lg '
        style={{backgroundColor:"Green"}}
        >
        Green</button>

        <button onClick={()=>setcolor("blue")}
      className='outline-none px-4 py-1 rounded-full text-white shadow-lg '
        style={{backgroundColor:"blue"}}
        >
        Blue</button>

        <button onClick={()=>setcolor("Orange")}
      className='outline-none px-4 py-1 rounded-full text-white shadow-lg '
        style={{backgroundColor:"Orange"}}
        >
        Orange</button>

        <button onClick={()=>setcolor("black")} 
      className='outline-none px-4 py-1 rounded-full text-white shadow-lg '
        style={{backgroundColor:"black"}}
        >
        black</button>

        <button onClick={()=>setcolor("yellow")}
      className='outline-none px-4 py-1 rounded-full text-white shadow-lg '
        style={{backgroundColor:"yellow"}}
        >
        yellow</button>


      </div>
      </div>

    </div>
  )
}

export default App
