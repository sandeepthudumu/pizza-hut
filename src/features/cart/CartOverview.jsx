import { Link } from "react-router-dom";
import {useSelector} from "react-redux"
import { getTotalCartPrice, getTotalCartQuantity } from "./cartSlice";
import {formatCurrency} from "../../utils/helpers"


function CartOverview() {
const totalCartQuantity =
useSelector(getTotalCartQuantity)
const totalcartprice = useSelector(getTotalCartPrice)
if(!totalCartQuantity)return null ;
  return (
    <div className="bg-stone-800 text-stone-200 uppercase
     px-4 py-4 flex items-center justify-between sm:px-6 md:text-base">
      <p className="bg-stone-800 font-semibold space-x-4">
        <span>{totalCartQuantity} pizzas</span>
        <span>{formatCurrency(totalcartprice)}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>

    </div>
  );
}

export default CartOverview;
