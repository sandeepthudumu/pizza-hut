import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const LinkButton = ({children,to}) => {
  const className ="px-6 py-2 bg-green-600 rounded-full font-semibold text-white"
    const navigate = useNavigate();

  if(to==="-1")return <button className={className} onClick={() => navigate(-1)}>{children}</button>


  return (
    <Link to={to} className={className}>{children}</Link>
  )
}

export default LinkButton