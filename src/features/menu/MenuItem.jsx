import { formatCurrency } from "../../utils/helpers";
import Button from '../../UI/Button';
import { useDispatch, useSelector } from "react-redux";
import { addItem, getCurrentQuantityById } from "../cart/cartSlice";
import Deleteitem from "../cart/Deleteitem";



function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const currentQuantity =useSelector(getCurrentQuantityById(id))
  console.log(currentQuantity)
  const isIncart =currentQuantity >0
  const dispatch =useDispatch()
function handleAddtoCart(){
const newItems={
   pizzaId:id,
        name,
        quantity:1,
        unitPrice,
        totalPrice:unitPrice *1
}
dispatch(addItem(newItems))
}
  return (
    <li className="flex gap-2">
      <img
        src={imageUrl}
        alt={name}
        className={`${soldOut ? 'opacity-70 grayscale' : ''}`}
      />

      <div className="flex grow flex-col pt-5">
        {/* Name & Ingredients closer together */}
        <p className="font-medium mb-1">{name}</p>
        <p className="text-sm capitalize italic mb-2">
          {ingredients.join(', ')}
        </p>

        {/* Price & Button with bottom margin */}
        <div className="mt-auto flex items-center justify-between mb-4">
          {!soldOut ? (
            <p className="font-serif">{formatCurrency(unitPrice)}</p>
          ) : (
            <p>Sold out</p>
          )}
{ isIncart &&  <Deleteitem pizzaId={id}/>}
       {  !soldOut && !isIncart && <Button type="small" onClick={handleAddtoCart} >Add to cart</Button>}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
