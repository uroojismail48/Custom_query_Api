import React, { useState, useEffect } from 'react';
import './app.css'
import axios from 'axios';
function App() {
const [data, setData ] = useState([])
const [error, setError] = useState(false)
const [loading, setLoading] = useState(false)
const [search, setSearch] = useState('')
useEffect(() => {
  const controller = new AbortController()
  ;(async ( ) => {
   try {
    setLoading (true)
    setError(false)
      const response = await axios.get('./api/data?search='+search  ,{ signal: controller.signal})
     setData(response.data)
     console.log(response.data)
     setLoading(false)
   } catch (error) {
    if(axios.isCancel(error)){
      console.log('request canceled' , error.message)
      return
    }
    setError(true)
    setLoading(false)
   }
}) ()
  return () => controller.abort()
}, [search])

if(error){
  return <h1>something went wrong</h1>
}
if(loading){
return <h1>loading...
</h1>
}
return (
    <div>
      <h1>Custom Query axios / race condition</h1>
      <button >Data length is : {data.length}</button>
    <input type="text" palceholder="search" value ={search} onChange={ (e)  => setSearch(e.target.value) } />
    <div className="container">
    <p>{JSON.stringify(data)}</p>
    </div>
    </div>
  )
}

export default App
