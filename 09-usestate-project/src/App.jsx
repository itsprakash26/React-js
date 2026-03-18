import React, { useState } from 'react'

const App = () => {
const [num, setnum] = useState(0)
function incnum(){
setnum(num+1)

}
function decnum(){
  setnum(num-1)
}
function resate(){
  setnum(0)
}
  return (
    <div className="flex flex-col items-center gap-4 bg-gray-100 p-6 rounded-lg">
  <h1 className="text-3xl font-bold text-gray-800">
    {num}
  </h1>

  <div className="flex gap-4">
    <button onClick={incnum} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition">
      Increase
    </button>

    <button onClick={decnum} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">
      Decrease
    </button>

<button onClick={resate} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
      Resate
    </button>

  </div>
</div>

  )
}

export default App
