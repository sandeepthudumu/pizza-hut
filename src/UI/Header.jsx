
import { Link } from 'react-router-dom'
import SearchOrder from '../features/order/SearchOrder'
import Username from '../features/user/Username'

const Header = () => {
  return (
    <header className='bg-yellow-500 flex items-center flex justify-between py-5 border-b border-stone-300'>
  <Link to="./"><img src="./img2.png" alt="LOGO" className='w-40' /></Link>
  <SearchOrder/>
<Username/>
    </header>
  )
}

export default Header