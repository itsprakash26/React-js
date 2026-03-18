import React from 'react'

const App = () => {
  const pagescrolling = (elem)=>{
  if(elem>0){
    console.log('sidha scrolling');
    
  }
  else{
    console.log('ulta scrolling');
  }
    
  }



  return (
    <div onWheel={(elem)=>{
      pagescrolling(elem.deltaY)
    }}>
      <div className='h-150 w-full bg-amber-600'></div>
       <div className='h-150 w-full bg-amber-900'></div>
        <div className='h-150 w-full bg-amber-100'></div>
    </div>
  )
}

export default App
