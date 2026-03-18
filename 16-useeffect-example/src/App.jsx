import React, { useEffect, useState } from 'react'

const App = () => {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

function achange() {
  console.log('a changing');
}
function bchange() {
  console.log('b changing');
}

useEffect( function(){
  achange()
},[a])

useEffect( function(){
  bchange()
},[b])

  return (
   <div className="main">
  <div className="row">
    <h1>{a}</h1>
    <button onClick={() => setA(a + 1)}>changeA</button>
  </div>

  <div className="row">
    <h1>{b}</h1>
    <button onClick={() => setB(b - 1)}>changeB</button>
  </div>
</div>

  )
}

export default App
