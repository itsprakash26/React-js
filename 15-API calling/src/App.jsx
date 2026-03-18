import axios from "axios";
import { useState } from "react";


const App = () => {

  const [data, setdata] = useState([])

 const GETdata = async ()=> {
  
 const response = await axios.get('https://picsum.photos/v2/list')

setdata(response.data)

}


  return (
    <div >

      <button  class='btn' onClick={GETdata}>click</button>
     <div>
       
      {data.map(function (elem,idx) {
        return <div> 
          <h3>hello </h3>
          <h2>{elem.author} {idx}</h2>
           </div>

      })}

     </div>
    </div>
  )
}

export default App
