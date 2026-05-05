import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SearchOrder = () => {
const [query,setQuery]=useState("")
const navigate =useNavigate()

function handleSubmit(e){
    e.preventDefault()
    if(!query)return;
    navigate(`/order/${query}`)
    setQuery("")
}
  return (
    <form onSubmit={handleSubmit}>
        <input type="text" placeholder='search Order 🍕'
         className='outline-none sm:w-64 focus:ring opacity-50 focus:w-75 focus:outline focus:ring focus:ring-yellow-800 transition-all duration-300 bg-amber-100 border-none w-80 px-2 py-2 bg-amber-50 rounded-full'
         value={query} onChange={(e)=>setQuery(e.target.value)}/>
    </form>
  )
}

export default SearchOrder