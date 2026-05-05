import React from 'react'
import { useSelector } from 'react-redux'

const Username = () => {

  const username =useSelector((state)=>state.user.userName)
    if (!username) return null
  return (
    <div className='font-bold text-3xl text-sm md:block text-black px-10
    '>{username}</div>
  )
}

export default Username