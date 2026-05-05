import React from 'react'
import Button from "../../UI/Button";
import { useDispatch } from 'react-redux';
import  deleteItems  from './cartSlice';

const Deleteitem = (pizzaId) => {
    const dispatch =useDispatch()

  return (
    <div>
        
<Button type='small' className="red" pizzaId={pizzaId} onClick={()=>dispatch(deleteItems())}>Delete</Button>
    </div>
  )
}

export default Deleteitem