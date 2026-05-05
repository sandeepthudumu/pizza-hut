
import Header from './Header'
import CartOverview from '../features/cart/CartOverview'
import { Outlet, useNavigation } from 'react-router-dom'
import Loader from './Loader'

const AppLayout = () => {
  const navigation =useNavigation()
  const isLoading=navigation.state ==="loading"
  console.log("Navigation" ,navigation)

  return (
    <div className=' grid h-screen grid-rows-[auto_1fr_auto]'>
      {isLoading && <Loader/>}
      {/* loader works all time  if its true */}
      {/* {true && <Loader/>}   */}
        <Header/>
        <div className=''>
                  <main className='max-w-3xl mx-auto'>
<Outlet/>
        </main>
        </div>

        <CartOverview/>
    </div>
  )
}

export default AppLayout