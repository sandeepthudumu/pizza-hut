import { Link } from 'react-router-dom';
import { MdKeyboardBackspace } from "react-icons/md";
import { FcEmptyFilter } from "react-icons/fc";
import { GiFullPizza } from "react-icons/gi";
function EmptyCart() {
  return (
    <div className='px-4 py-6'>
      <Link to="/menu"><MdKeyboardBackspace /></Link>

      <p className='text-semi font-bold m-7 text-2xl px-6 flex items-center py-2'>Your cart is still empty <FcEmptyFilter />, Start adding some pizzas <GiFullPizza />
 </p>
    </div>
  );
}

export default EmptyCart;
