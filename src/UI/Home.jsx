import { useSelector } from "react-redux";
import CreateUser from "../features/user/CreateUser"
import Button from "./Button";
function Home() {
  const username=useSelector((state)=>state.user.userName)
  return (
    <div className="my-10 text-center sm:my-16 ">
      <h1 className=" text-2xl mb-8 md:text-3xl font-semibold">
        <span className="text-2xl text-gray-600">   The best pizza.</span>
     
        <br />
        <span className="text-yellow-600">  Straight out of the oven, straight to you.</span>
      
      </h1>
{  username === "" ? (<CreateUser/>) :(<Button to="/menu" type="primary">Continue ordering , {username}</Button>) }
    </div>
  );
}

export default Home;
