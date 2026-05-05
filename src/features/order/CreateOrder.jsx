import { useState } from "react";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../UI/Button";
import { useDispatch, useSelector } from "react-redux";
import { getCart } from "../cart/cartSlice";
import EmptyCart from "../cart/EmptyCart"
import { fetchAddress } from "../user/userSlice";
// keep the regex if you want to validate:
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );

const basePizza = { size: "Medium", crust: "Thin" };



function CreateOrder() {
  // const username =useSelector((state)=>state.user.userName)
  const navigation =useNavigation()
  const isSubmitting=navigation.state ==="submitting"
  const formErrors =useActionData();
  const [withPriority, setWithPriority] = useState(false);
  const {username,status:addressStatus,position,address,error:errorAddress}=useSelector((state)=>state.user)
  const isLoadingAddress= addressStatus ==="loading"
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const cart = useSelector(getCart)
  const dispatch =useDispatch()
  console.log(cart)
  if (!cart.length) return <EmptyCart/>

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidPhone(phone)) {
      setPhoneError("Please enter a valid phone number.");
      return;
    }
    const orderPayload = {
      customer: e.target.customer.value.trim(),
      phone,
      address: e.target.address.value.trim(),
      withPriority,
      cart,
    };
    console.log("Sending order:", orderPayload);
    // dispatch Redux action, send to backend, etc.
  };

  return (
    <div className="px-4 py-6">
      <h2 className="mb-8 text-xl font-semibold">Ready to order? Let&apos;s go!</h2>

   <Form method="POST">
  {/* First Name */}
  <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
    <label className="sm:basis-40">First Name</label>
    <input
      className="input flex-1"
      type="text"
      name="customer"
      defaultValue={username}
      required
    />
  </div>

  {/* Phone number */}
  <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
    <label className="sm:basis-40">Phone number</label>
    <input
      className="input flex-1"
      type="tel"
      name="phone"
      value={phone}
      onChange={(e) => {
        setPhone(e.target.value);
        if (phoneError) setPhoneError("");
      }}
      onBlur={() => {
        if (phone && !isValidPhone(phone)) {
          setPhoneError("Invalid phone number format.");
        }
      }}
      required
    />
    {formErrors && (
      <p className="text-red-500 text-sm">{formErrors.phone}</p>
    )}
  </div>

  {/* Address */}
  <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center relative">
    <label className="sm:basis-40">Address</label>
    <input
      className="input flex-1"
      type="text"
      name="address"
      required
      disabled={isLoadingAddress}
      defaultValue={address}
    />
    {
      addressStatus ==="error" && (<p className="mt-2 rounded-full p-2 text-sm text-red-500">
        {errorAddress}
      </p>)
    }
  <div>
   { !position.latitude && !position.longitude &&  <span className="absolute right-[5px] z-50">
     <Button       disabled={isLoadingAddress} type="small" onClick={(e)=>{e.preventDefault();
      dispatch(fetchAddress())}}>Get position</Button>
  </span>}
  </div>
  </div>

   

        <div  className=" mb-12 flex items-center justify-between gap-2">
     <div className="grow">
           <input
          className="h-6 accent-amber-300  focus:ring-offset-2"
            type="checkbox"
            name="priority"
            id="priority"
            // checked={withPriority}
            // onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to give your order priority?</label>
     </div>
        </div>
        <div>
          <input type="hidden"  value={JSON.stringify(cart)}  name="cart" />
          <input type="hidden" name="position" value={position.longitude && position.longitude ?`${position.latitude},${position.longitude}`:""}  />
        </div>

        <Button 
        type="primary" disabled={isSubmitting}>{isSubmitting ? "place a order now":"order now"}</Button>
      </Form>
    </div>
  );
}
export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "on"
  };
console.log(order)
  console.log("Final Order Payload:", order); // 🔍 Inspect this in console
  const errors ={}
  if(!isValidPhone(order.phone))
    errors.phone= "please give us the contact number ,we might contact you ";
  if(Object.keys(errors).length>0)return errors;
// if everything is okay create new orders and redirect
  const newOrder = await createOrder(order);

  return redirect(`/order/${newOrder.id}`);

}


export default CreateOrder;
