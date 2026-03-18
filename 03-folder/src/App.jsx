import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className='parent'>
     <Card user = 'Aman' age={18} img="https://plus.unsplash.com/premium_photo-1765874178186-e05e07c6b8ea?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
     <Card user = 'Rani' age={19} img="https://images.unsplash.com/photo-1765850260580-b9452d5ee14d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzMnx8fGVufDB8fHx8fA%3D%3D" />
     <Card user = 'Prakash' age={19} img="https://plus.unsplash.com/premium_photo-1661764559771-8f78623b352c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2Mnx8fGVufDB8fHx8fA%3D%3D" />
     <Card user ='Sonia' age={20} img="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0M3x8fGVufDB8fHx8fA%3D%3D" />
    </div>
  )
}

export default App