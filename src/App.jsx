import axios from 'axios'
import { useEffect, useState } from 'react'

const App=()=>{

 const [userData,setUserData] = useState([]);

const getData = async ()=>{
  const response = await axios.get('https://picsum.photos/v2/list?page=3&limit=20')
  setUserData(response.data) 
}

useEffect(function(){
  getData()
},[])


let printUserData = 'No User Available'

if(userData.length>0){
  printUserData =userData.map(function(elem,idx){
    return <div key={idx} className='px-2'>
 <a href={elem.url} target='_blank'>
  <div className='h-60 w-64 bg-white rounded-2xl'> 
      <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
    </div>
    <h2 className='text-xl font-bold'>{elem.author}</h2>
 </a>
    </div>
  })
}


  return(
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
    <div className='flex flex-wrap gap-5'>
    {printUserData}
   </div>
    </div>
  )
}
export default App