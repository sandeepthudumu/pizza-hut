import { formatCurrency } from "../../utils/helpers";

function OrderItem({ item, isLoadingIngredients, ingredients }) {
  const { quantity, name, totalPrice } = item;

  return (
    <li className="py-3">
      <div className="flex items-center justify-between text-sm">
        <p >
          <span>{quantity}&times;</span> {name}
        </p>
        <p>{formatCurrency(totalPrice)}</p>
      </div>
      <p className="text-stone-500 text-sm px-4 bg-amber-50 capitalize italic py-3">
        {isLoadingIngredients? "Loading...":ingredients?.join(",")} </p>
    </li>
  );
}

export default OrderItem;
